/**
 * Model Constellation Picker — multi-vendor model picker for the DSH composer.
 *
 * Replaces the stock model chip with a searchable constellation matrix / compact
 * list, persistent pins & recents, remembered routes, and a reasoning-depth bubble.
 *
 * Contract copied from @deepseek-ai/dsh-client-ui-model-selection:
 *   slot  conversation.input.model
 *   props { available, directory (store), load(), select(selection), locked }
 */
import { VENDORS } from "./core/vendor.js";
import { getMessages, resolveLocale } from "./core/i18n.js";
import { effortsOf } from "./core/reasoning.js";
import { filterChoices, toWarnings } from "./core/catalog.js";
import { createPreferencesStore, resolveCardRoute } from "./core/preferences.js";
import { seatBox, panelBox, positionedBodyOrigin } from "./core/positioning.js";
import { createBurstGuard } from "./core/burst.js";
import { detectContainingBlock } from "./core/containing-block.js";
import { clockDarkNow, resolveTheme } from "./core/theme.js";
import { overlayAction } from "./core/interaction.js";
import { createPickerController } from "./adapter/controller.js";
import { PCM_CSS } from "./ui/styles.js";
import { renderTriggerChip } from "./ui/components/TriggerChip.js";
import { renderDetailBubble } from "./ui/components/DetailBubble.js";
import { renderPickerPanel } from "./ui/components/PickerPanel.js";

window.__ModuleLoader__.load({
  id: "dsh-constellation-picker",
  factory: (require) => {
    "use strict";

    /*__INJECT_MODULES__*/

    const module = { exports: {} };
    const exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });

    const trace = (...args) => {
      try {
        console.info("[pcm]", args.map(String).join(" "));
      } catch {
        /* logging must never break the bundle */
      }
    };

    const react = require("react");
    const createPortal = require("react-dom").createPortal;
    const h = react.createElement;
    const useState = react.useState;
    const useEffect = react.useEffect;
    const useMemo = react.useMemo;
    const useRef = react.useRef;
    const useSyncExternalStore = react.useSyncExternalStore;

    const sharedPrefs = createPreferencesStore();

    function ensureStyle() {
      const existing = document.getElementById("pcm-style");
      if (existing) {
        if (existing.textContent !== PCM_CSS) existing.textContent = PCM_CSS;
        return;
      }
      const style = document.createElement("style");
      style.id = "pcm-style";
      style.textContent = PCM_CSS;
      document.head.appendChild(style);
    }

    // ─────────────────────────────────────────────────────────── picker

    function PeriodicPicker(props) {
      const available = props.available !== false;
      const directory = props.directory;
      const load = props.load || (() => {});
      const select = props.select || (() => Promise.resolve({ ok: true }));
      const locked = props.locked === true;
      const seatMode = props.seatMode === true;
      const registry = props.registry || null;
      const localeService = props.localeService || null;
      const prefsStore = props.preferences || sharedPrefs;

      const [superseded, setSuperseded] = useState(false);

      const controller = useMemo(() => createPickerController({ directory, select, load }), [directory]);
      const state = useSyncExternalStore(controller.subscribe, controller.getSnapshot);
      const prefs = useSyncExternalStore(prefsStore.subscribe, prefsStore.getSnapshot);

      const [locale, setLocale] = useState(() =>
        resolveLocale(localeService, typeof document !== "undefined" ? document : null, typeof navigator !== "undefined" ? navigator : null),
      );
      const msg = useMemo(() => getMessages(locale), [locale]);

      const [open, setOpen] = useState(false);
      const [closing, setClosing] = useState(false);
      const [hovered, setHovered] = useState(null);
      const [submenu, setSubmenu] = useState(null); // { key, routeIndex, rect }
      const [error, setError] = useState(null);
      const [seat, setSeat] = useState(null);
      const [theme, setTheme] = useState({ dark: false });
      const [clockDark, setClockDark] = useState(() => clockDarkNow());
      const [query, setQuery] = useState("");
      const [activeTab, setActiveTab] = useState("all");
      const [cursor, setCursor] = useState(-1);
      const [subCursor, setSubCursor] = useState(0);
      const [narrow, setNarrow] = useState(() => (typeof window !== "undefined" ? window.innerWidth < 600 : false));

      const themeMode = prefs.themeMode || "auto";
      const viewMode = prefs.viewMode || "list";
      const effectiveView = narrow ? "list" : viewMode;
      const dark =
        themeMode === "clock"
          ? clockDark
          : themeMode === "light"
            ? false
            : themeMode === "dark"
              ? true
              : theme.dark;

      const searchRef = useRef(null);
      const loopRef = useRef(null);
      const stateRef = useRef(null);
      const stopTimerRef = useRef(0);
      const closeTimerRef = useRef(0);
      const triggerRef = useRef(null);
      const rootRef = useRef(null);
      const seatNodeRef = useRef(null);
      const panelNodeRef = useRef(null);
      const cardRefs = useRef({});
      const focusRef = useRef(null);
      const openRef = useRef(open);
      openRef.current = open;
      stateRef.current = state;

      // Sync locale from DSH locale service or <html lang>
      useEffect(() => {
        const readLocale = () => {
          const next = resolveLocale(
            localeService,
            typeof document !== "undefined" ? document : null,
            typeof navigator !== "undefined" ? navigator : null,
          );
          setLocale((prev) => (prev === next ? prev : next));
        };
        readLocale();
        const unsub =
          localeService && typeof localeService.subscribe === "function" ? localeService.subscribe(readLocale) : null;
        let langObserver = null;
        if (typeof MutationObserver === "function" && document?.documentElement) {
          langObserver = new MutationObserver(readLocale);
          langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
        }
        return () => {
          if (typeof unsub === "function") unsub();
          if (langObserver) langObserver.disconnect();
        };
      }, [localeService]);

      // Track narrow viewport for responsive list fallback
      useEffect(() => {
        const onResize = () => setNarrow(window.innerWidth < 600);
        window.addEventListener("resize", onResize);
        return () => window.removeEventListener("resize", onResize);
      }, []);

      useEffect(() => {
        if (themeMode !== "clock") return undefined;
        setClockDark(clockDarkNow());
        const timer = setInterval(() => setClockDark(clockDarkNow()), 60 * 1000);
        return () => clearInterval(timer);
      }, [themeMode]);

      const themeVars = theme.dark
        ? {
            "--pcm-fg": "var(--dsw-alias-label-primary, #e2e8f0)",
            "--pcm-bg": "var(--dsw-alias-bg-layer-2, rgba(255,255,255,.07))",
            "--pcm-bd": "var(--dsw-alias-border-l1, rgba(255,255,255,.15))",
            "--pcm-effort-fg": "var(--dsw-alias-label-tertiary, #94a3b8)",
            "--pcm-hoverfg": "var(--dsw-alias-label-primary, #bfdbfe)",
            "--pcm-hoverbg": "var(--dsw-alias-interactive-bg-hover, rgba(96,165,250,.16))",
            "--pcm-hoverbd": "var(--dsw-alias-border-l2, rgba(147,197,253,.55))",
          }
        : {
            "--pcm-fg": "var(--dsw-alias-label-primary, #334155)",
            "--pcm-bg": "var(--dsw-alias-bg-base, #ffffff)",
            "--pcm-bd": "var(--dsw-alias-border-l1, rgba(15,23,42,.10))",
            "--pcm-effort-fg": "var(--dsw-alias-label-tertiary, #64748b)",
            "--pcm-hoverfg": "var(--dsw-alias-state-business-primary, #1d4ed8)",
            "--pcm-hoverbg": "var(--dsw-alias-interactive-bg-hover, #f7fbff)",
            "--pcm-hoverbd": "var(--dsw-alias-border-l2, rgba(37,99,235,.45))",
          };

      useEffect(ensureStyle, []);

      // Single-chip deduplication between model slot and dock fallback
      useEffect(() => {
        if (!registry) return undefined;
        if (seatMode) {
          registry.seat = true;
          return () => {
            registry.seat = false;
          };
        }
        const check = () => {
          if (registry.seat) setSuperseded(true);
        };
        check();
        const timer = setInterval(check, 500);
        return () => clearInterval(timer);
      }, [registry, seatMode]);

      // Auto theme follows DSH's effective theme (body[data-ds-dark-theme] / attrs / class / bg)
      useEffect(() => {
        if (themeMode !== "auto") return undefined;
        let alive = true;
        const read = () => {
          if (!alive) return;
          const next = resolveTheme(document, window).dark;
          setTheme((prev) => (prev.dark === next ? prev : { dark: next }));
        };
        read();
        const observer = new MutationObserver(read);
        for (const el of [document.documentElement, document.body]) {
          if (el) {
            observer.observe(el, {
              attributes: true,
              attributeFilter: ["class", "style", "data-ds-dark-theme", "data-theme", "data-color-mode"],
            });
          }
        }
        const media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;
        if (media?.addEventListener) media.addEventListener("change", read);
        const timer = setInterval(read, 2000);
        return () => {
          alive = false;
          observer.disconnect();
          if (media?.removeEventListener) media.removeEventListener("change", read);
          clearInterval(timer);
        };
      }, [themeMode]);

      useEffect(
        () => () => {
          if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
        },
        [],
      );

      useEffect(() => {
        trace("picker rendered");
      }, []);

      // ── seat: keep the stock chip hidden and mirror its box
      useEffect(() => {
        let hiddenNode = null;
        const transformedDoc = (() => {
          try {
            return detectContainingBlock(window, document);
          } catch {
            return false;
          }
        })();

        const boxOrigin = () => {
          if (!transformedDoc) return { origin: { x: 0, y: 0 }, scroll: { x: 0, y: 0 } };
          try {
            const positioned = getComputedStyle(document.body).position !== "static";
            if (!positioned) return { origin: { x: 0, y: 0 }, scroll: { x: window.scrollX, y: window.scrollY } };
            const body = document.body;
            return positionedBodyOrigin(body.getBoundingClientRect(), {
              left: body.clientLeft,
              top: body.clientTop,
            });
          } catch {
            return { origin: { x: 0, y: 0 }, scroll: { x: window.scrollX, y: window.scrollY } };
          }
        };

        const composerHost = () => {
          let host = document.querySelector("textarea, [contenteditable='true']");
          for (let depth = 0; depth < 6 && host; depth += 1) {
            if (host.offsetHeight > 90) break;
            host = host.parentElement;
          }
          return host;
        };

        let resizeObserver = null;
        if (typeof ResizeObserver === "function") {
          resizeObserver = new ResizeObserver(() => burst(300));
        }

        const isPickerNode = (node) => {
          for (let el = node; el && el !== document.body; el = el.parentElement) {
            if (el === rootRef.current) return true;
            const cls = el.className;
            if (typeof cls === "string" && /(^|\s)pcm-/.test(cls)) return true;
            if (el.hasAttribute && el.hasAttribute("data-pcm-menu")) return true;
          }
          return false;
        };

        const locate = () => {
          if (seatMode) return;
          const root = rootRef.current;
          const currentName = (() => {
            const now = stateRef.current ? stateRef.current.current : null;
            if (!now) return null;
            for (const group of (stateRef.current ? stateRef.current.groups : []) || []) {
              for (const model of group.models || []) {
                if (group.id === now.provider && model.id === now.model) return model.name;
              }
            }
            return null;
          })();
          let target = null;
          if (hiddenNode && hiddenNode.isConnected && !isPickerNode(hiddenNode)) {
            const box = hiddenNode.getBoundingClientRect();
            const text = (hiddenNode.textContent || "").replace(/\s+/g, " ");
            const structural = Boolean(
              hiddenNode.getAttribute("aria-haspopup") || hiddenNode.getAttribute("aria-expanded"),
            );
            const byLabel =
              /(low|medium|high|extra|max|minimal|请选择模型|select model)/i.test(text) ||
              Boolean(currentName && text.includes(currentName));
            const sized = box.width >= 20 && box.height >= 14;
            const near = box.bottom > -window.innerHeight && box.top < window.innerHeight * 2;
            if (sized && near && (structural || byLabel)) target = hiddenNode;
          }
          if (!target) {
            const scope = composerHost() || document.body;
            const candidates = [];
            for (const node of scope.querySelectorAll("button, [role='button']")) {
              if (root && root.contains(node)) continue;
              if (isPickerNode(node)) continue;
              const rect = node.getBoundingClientRect();
              if (rect.width < 36 || rect.height < 16 || rect.width > 460) continue;
              const text = (node.textContent || "").replace(/\s+/g, " ").trim();
              if (!text || text.length > 64) continue;
              candidates.push(node);
            }
            const label = (node) => (node.textContent || "").replace(/\s+/g, " ").trim();
            const popup = candidates.filter(
              (node) => node.getAttribute("aria-haspopup") || node.getAttribute("aria-expanded") === "false",
            );
            target =
              popup.find((node) => /(low|medium|high|extra|max|minimal|默认|档)/i.test(label(node))) ||
              (popup.length ? popup.sort((a, b) => b.getBoundingClientRect().left - a.getBoundingClientRect().left)[0] : null) ||
              (currentName ? candidates.find((node) => label(node).includes(currentName)) : null) ||
              candidates.find((node) => /^(请选择模型|select model)$/i.test(label(node))) ||
              null;
          }
          if (!target) {
            const nextDark = resolveTheme(document, window).dark;
            setTheme((prev) => (prev.dark === nextDark ? prev : { dark: nextDark }));
            const seatNode = seatNodeRef.current;
            if (seatNode) seatNode.style.visibility = "hidden";
            return;
          }
          const nextDark = resolveTheme(document, window).dark;
          setTheme((prev) => (prev.dark === nextDark ? prev : { dark: nextDark }));
          if (hiddenNode !== target) {
            if (hiddenNode) {
              hiddenNode.style.visibility = "";
              hiddenNode.removeAttribute("data-pcm-hidden");
            }
            hiddenNode = target;
            target.style.visibility = "hidden";
            target.setAttribute("data-pcm-hidden", "1");
          }
          const seatNode = seatNodeRef.current;
          if (seatNode && seatNode.style.visibility === "hidden") seatNode.style.visibility = "";
          const rect = target.getBoundingClientRect();
          setSeat((prev) => {
            if (prev && Math.abs(prev.width - rect.width) < 1 && Math.abs(prev.height - rect.height) < 1) return prev;
            return { left: rect.left, top: rect.top, width: rect.width, height: rect.height };
          });
          if (resizeObserver) {
            try {
              resizeObserver.disconnect();
              resizeObserver.observe(document.documentElement);
              const host = composerHost();
              if (host) resizeObserver.observe(host);
            } catch {
              /* ignore */
            }
          }
          sync();
        };

        const sync = () => {
          const stock = seatMode ? triggerRef.current : hiddenNode;
          if (!stock || !stock.isConnected) return;
          const rect = stock.getBoundingClientRect();
          const ctx = { transformed: transformedDoc, ...boxOrigin() };
          const seatNode = seatMode ? null : seatNodeRef.current;
          if (seatNode) {
            const box = seatBox(rect, ctx);
            seatNode.style.position = box.position;
            seatNode.style.left = `${box.left}px`;
            seatNode.style.top = `${box.top}px`;
            seatNode.style.width = `${box.width}px`;
            seatNode.style.height = `${box.height}px`;
          }
          const panelNode = panelNodeRef.current;
          if (panelNode && openRef.current) {
            const box = panelBox({
              ...ctx,
              rect,
              panelWidth: panelNode.offsetWidth || 588,
              panelHeight: panelNode.offsetHeight || 404,
              viewportWidth: window.innerWidth,
              viewportHeight: window.innerHeight,
            });
            panelNode.style.position = box.position;
            panelNode.style.left = `${box.left}px`;
            panelNode.style.maxHeight = `${Math.min(404, box.maxHeight)}px`;
            if (box.top === null) {
              panelNode.style.top = "auto";
              panelNode.style.bottom = `${box.bottom}px`;
            } else {
              panelNode.style.top = `${box.top}px`;
              panelNode.style.bottom = "auto";
            }
          }
        };

        let raf = 0;
        let burstUntil = 0;
        const startLoop = () => {
          if (raf || document.hidden) return;
          const tick = () => {
            sync();
            if (!openRef.current && performance.now() > burstUntil) {
              raf = 0;
              sync();
              return;
            }
            raf = requestAnimationFrame(tick);
          };
          raf = requestAnimationFrame(tick);
        };
        const stopLoop = () => {
          if (!raf) return;
          cancelAnimationFrame(raf);
          raf = 0;
        };
        const burstGuard = createBurstGuard(3);
        const burst = (ms, urgent = true) => {
          burstUntil = burstGuard.next(performance.now(), ms, urgent);
          startLoop();
        };
        const stopAfter = (delay) => burst(delay);
        loopRef.current = { start: startLoop, stop: stopLoop, sync, burst, stopAfter };

        locate();
        sync();

        const onLayoutSignal = () => burst(600);
        const onInteraction = () => burst(900);
        window.addEventListener("resize", onLayoutSignal);
        window.addEventListener("scroll", onLayoutSignal, true);
        document.addEventListener("transitionend", onLayoutSignal, true);
        document.addEventListener("animationend", onLayoutSignal, true);
        document.addEventListener("pointerdown", onInteraction, true);
        document.addEventListener("focusin", onInteraction, true);

        const onVisibility = () => {
          if (document.hidden) stopLoop();
          else if (openRef.current) startLoop();
          else sync();
        };
        document.addEventListener("visibilitychange", onVisibility);

        let relocated = 0;
        const observer = new MutationObserver(() => {
          if (!hiddenNode || !hiddenNode.isConnected) {
            if (!relocated) {
              relocated = setTimeout(() => {
                relocated = 0;
                locate();
              }, 60);
            }
          }
          burst(500, false);
        });
        if (!seatMode) observer.observe(document.body, { childList: true, subtree: true });
        return () => {
          stopLoop();
          burstGuard.reset();
          if (stopTimerRef.current) clearTimeout(stopTimerRef.current);
          loopRef.current = null;
          observer.disconnect();
          if (resizeObserver) resizeObserver.disconnect();
          if (relocated) clearTimeout(relocated);
          window.removeEventListener("resize", onLayoutSignal);
          window.removeEventListener("scroll", onLayoutSignal, true);
          document.removeEventListener("transitionend", onLayoutSignal, true);
          document.removeEventListener("animationend", onLayoutSignal, true);
          document.removeEventListener("pointerdown", onInteraction, true);
          document.removeEventListener("focusin", onInteraction, true);
          document.removeEventListener("visibilitychange", onVisibility);
          if (hiddenNode) {
            hiddenNode.style.visibility = "";
            hiddenNode.removeAttribute("data-pcm-hidden");
          }
        };
      }, []);

      // ── catalog + derived views
      const cards = state.cards;
      const groups = state.providers;
      const warnings = toWarnings(state.failures);
      const current = state.current;

      const cardByKey = useMemo(() => {
        const m = new Map();
        for (const c of cards) m.set(c.key, c);
        return m;
      }, [cards]);

      const pinSet = useMemo(() => new Set(prefs.pins || []), [prefs.pins]);
      const pinnedCards = useMemo(
        () => (prefs.pins || []).map((k) => cardByKey.get(k)).filter(Boolean),
        [prefs.pins, cardByKey],
      );
      const recentCards = useMemo(
        () => (prefs.recents || []).map((k) => cardByKey.get(k)).filter(Boolean),
        [prefs.recents, cardByKey],
      );

      // Reset tab if a provider disappears or pins/recents become empty
      useEffect(() => {
        if (activeTab === "all") return;
        if (activeTab === "pinned" && pinnedCards.length === 0) setActiveTab("all");
        else if (activeTab === "recent" && recentCards.length === 0) setActiveTab("all");
        else if (activeTab !== "pinned" && activeTab !== "recent" && !groups.some((g) => g.id === activeTab)) {
          setActiveTab("all");
        }
      }, [activeTab, pinnedCards.length, recentCards.length, groups]);

      const scopedCards = useMemo(() => {
        if (activeTab === "pinned") return pinnedCards;
        if (activeTab === "recent") return recentCards;
        if (activeTab !== "all") {
          const g = groups.find((item) => item.id === activeTab);
          return g ? g.cards : [];
        }
        return cards;
      }, [activeTab, pinnedCards, recentCards, groups, cards]);

      const visibleCards = useMemo(() => filterChoices(scopedCards, query), [scopedCards, query]);
      const visibleKeys = useMemo(() => new Set(visibleCards.map((c) => c.key)), [visibleCards]);

      const activeRouteOf = (card) => resolveCardRoute(card, current, prefs.routes?.[card?.key]);

      const currentCard = useMemo(
        () =>
          current
            ? cards.find((card) => card.routes.some((r) => r.provider === current.provider && r.model === current.model)) || null
            : null,
        [cards, current],
      );

      const ownsCurrent = (card) =>
        Boolean(
          current && card.routes.some((route) => route.provider === current.provider && route.model === current.model),
        );

      const previewCard = hovered ? cardByKey.get(hovered) || currentCard : currentCard;
      const previewRoute = previewCard ? activeRouteOf(previewCard) : null;

      // ── focus mode: gently lift the centred composer while panel is open
      const enterFocus = () => {
        try {
          if (focusRef.current) return;
          const triggerNode = triggerRef.current;
          if (!triggerNode) return;
          const triggerRect = triggerNode.getBoundingClientRect();
          if (triggerRect.top > window.innerHeight * 0.62) return;
          let wrap = document.querySelector("textarea, [contenteditable='true']");
          for (let depth = 0; depth < 5 && wrap; depth += 1) {
            if (wrap.offsetHeight > 90) break;
            wrap = wrap.parentElement;
          }
          if (!wrap) return;
          const wrapRect = wrap.getBoundingClientRect();
          const toBottom = Math.round(window.innerHeight - 18 - wrapRect.bottom);
          const cap = Math.round(window.innerHeight * 0.26);
          const delta = Math.min(toBottom, cap);
          if (delta < 6) return;
          const titles = [];
          for (const node of document.querySelectorAll("h1, h2, h3")) {
            if (titles.length >= 3) break;
            const rect = node.getBoundingClientRect();
            if (rect.height < 18 || rect.top > wrapRect.top + 8) continue;
            if (parseFloat(getComputedStyle(node).fontSize) < 22) continue;
            titles.push(node);
          }
          focusRef.current = { wrap, titles, transform: wrap.style.transform, transition: wrap.style.transition };
          wrap.style.transition = "transform 220ms cubic-bezier(0.22, 1, 0.36, 1)";
          wrap.style.transform = `translateY(${delta}px)`;
          for (const node of titles) {
            node.style.transition = "opacity 200ms ease, transform 200ms ease";
            node.style.opacity = "0";
            node.style.transform = "translateY(-10px)";
            node.style.pointerEvents = "none";
          }
          trace("focus on", delta, titles.length);
        } catch (err) {
          trace("focus failed", String(err && err.message ? err.message : err));
        }
      };

      const exitFocus = () => {
        const saved = focusRef.current;
        if (!saved) return;
        focusRef.current = null;
        try {
          saved.wrap.style.transform = saved.transform || "";
          saved.wrap.style.transition = saved.transition || "";
          for (const node of saved.titles) {
            node.style.opacity = "";
            node.style.transform = "";
            node.style.pointerEvents = "";
          }
        } catch {
          /* ignore */
        }
      };

      const openPanel = () => {
        if (!available) return;
        if (closeTimerRef.current) {
          clearTimeout(closeTimerRef.current);
          closeTimerRef.current = 0;
        }
        setSubmenu(null);
        setHovered(null);
        setError(null);
        setClosing(false);
        enterFocus();
        setOpen(true);
      };

      const closePanel = () => {
        setSubmenu(null);
        exitFocus();
        setClosing(true);
        if (closeTimerRef.current) clearTimeout(closeTimerRef.current);
        closeTimerRef.current = setTimeout(() => {
          closeTimerRef.current = 0;
          setOpen(false);
          setClosing(false);
        }, 160);
      };

      useEffect(() => {
        const loop = loopRef.current;
        if (!loop) return;
        if (open) {
          if (stopTimerRef.current) {
            clearTimeout(stopTimerRef.current);
            stopTimerRef.current = 0;
          }
          loop.start();
        } else {
          loop.stopAfter(650);
        }
      }, [open]);

      useEffect(() => {
        if (!open) return undefined;
        setQuery("");
        setCursor(-1);
        const timer = setTimeout(() => {
          try {
            searchRef.current?.focus();
          } catch {
            /* ignore */
          }
        }, 30);
        return () => clearTimeout(timer);
      }, [open]);

      // Keep highlighted card scrolled into view during keyboard navigation
      useEffect(() => {
        if (!open || cursor < 0) return;
        const card = visibleCards[cursor];
        if (!card) return;
        const node = cardRefs.current[card.key];
        if (node && typeof node.scrollIntoView === "function") {
          try {
            node.scrollIntoView({ block: "nearest", inline: "nearest" });
          } catch {
            /* ignore */
          }
        }
      }, [open, cursor, visibleCards]);

      const accept = async (card, route, effortId) => {
        if (!route) return;
        const selection = { provider: route.provider, model: route.model };
        if (effortId !== undefined) selection.reasoningEffort = effortId;
        try {
          const result = await select(selection);
          if (result && result.ok === false) {
            setError(`${result.error?.code || "error"}: ${result.error?.message || msg.switchFailed}`);
            return;
          }
        } catch (err) {
          setError(String(err && err.message ? err.message : err));
          return;
        }
        if (card) {
          prefsStore.recordRecent(card.key);
          prefsStore.rememberRoute(card.key, route);
        }
        setError(null);
        closePanel();
      };

      const openCard = (card, node) => {
        if (locked || !card) return;
        if (submenu && submenu.key === card.key) {
          setSubmenu(null);
          return;
        }
        const route = activeRouteOf(card);
        if (!route) return;
        const efforts = (route.reasoning && route.reasoning.efforts) || [];
        // If only 1 route and no reasoning efforts, switch immediately
        if (!efforts.length && card.routes.length <= 1) {
          accept(card, route);
          return;
        }
        const routeIndex = Math.max(card.routes.indexOf(route), 0);
        const rect = (node || triggerRef.current)?.getBoundingClientRect() || { left: 200, right: 360, top: 200, width: 160, height: 48 };
        setSubCursor(0);
        setSubmenu({ key: card.key, routeIndex, rect });
      };

      // Keyboard navigation
      useEffect(() => {
        if (!open) return undefined;
        const onKey = (event) => {
          if (event.key === "Escape") {
            event.stopPropagation();
            if (submenu) setSubmenu(null);
            else if (query) {
              setQuery("");
              setCursor(-1);
            } else {
              closePanel();
            }
            return;
          }
          const isDown = event.key === "ArrowDown" || (event.ctrlKey && event.key === "n");
          const isUp = event.key === "ArrowUp" || (event.ctrlKey && event.key === "p");
          if (isDown || isUp) {
            event.preventDefault();
            const delta = isDown ? 1 : -1;
            if (submenu) {
              const card = cardByKey.get(submenu.key);
              const route = card ? card.routes[submenu.routeIndex || 0] : null;
              const maxIdx = Math.max(effortsOf({ reasoning: route?.reasoning }, locale).length - 1, 0);
              setSubCursor((prev) => Math.max(0, Math.min(prev + delta, maxIdx)));
              return;
            }
            setCursor((prev) => {
              if (!visibleCards.length) return -1;
              const next = prev < 0 ? (delta > 0 ? 0 : visibleCards.length - 1) : prev + delta;
              return Math.max(0, Math.min(next, visibleCards.length - 1));
            });
            return;
          }
          if (submenu && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
            const card = cardByKey.get(submenu.key);
            if (card && card.routes.length > 1) {
              event.preventDefault();
              const delta = event.key === "ArrowRight" ? 1 : -1;
              const nextIdx = (submenu.routeIndex + delta + card.routes.length) % card.routes.length;
              prefsStore.rememberRoute(card.key, card.routes[nextIdx]);
              setSubCursor(0);
              setSubmenu((prev) => (prev ? { ...prev, routeIndex: nextIdx } : prev));
            }
            return;
          }
          if (event.key === "Enter") {
            event.preventDefault();
            if (submenu) {
              const card = cardByKey.get(submenu.key);
              const route = card ? card.routes[submenu.routeIndex || 0] : null;
              const efforts = route ? effortsOf({ reasoning: route.reasoning }, locale) : [];
              if (!efforts.length && route) {
                accept(card, route);
                return;
              }
              const tier = efforts[subCursor] || efforts[0];
              if (route && tier) accept(card, route, tier.id);
              return;
            }
            const card = visibleCards[cursor >= 0 ? cursor : 0];
            if (!card) return;
            openCard(card, cardRefs.current[card.key] || triggerRef.current);
          }
        };
        document.addEventListener("keydown", onKey, true);
        return () => document.removeEventListener("keydown", onKey, true);
      }, [open, submenu, query, cursor, subCursor, visibleCards, cardByKey, locale]);

      const trigger = renderTriggerChip(h, {
        triggerRef,
        open,
        onToggle: open ? closePanel : openPanel,
        currentCard,
        activeRoute: currentCard ? activeRouteOf(currentCard) : null,
        currentEffort: current?.reasoningEffort,
        locale,
        msg,
      });

      const triggerSlot = seat
        ? createPortal(
            h(
              "span",
              {
                className: "pcm-seat",
                ref: seatNodeRef,
                style: {
                  ...themeVars,
                  position: "fixed",
                  left: `${seat.left}px`,
                  top: `${seat.top}px`,
                  width: `${seat.width}px`,
                  height: `${seat.height}px`,
                  display: "flex",
                  alignItems: "center",
                  overflow: "hidden",
                  zIndex: 9,
                },
              },
              trigger,
            ),
            document.body,
          )
        : trigger;

      if (!seatMode && superseded) return null;

      if (!open) {
        return h("span", { ref: rootRef, style: { display: "inline-flex", marginLeft: "auto", ...themeVars } }, triggerSlot);
      }

      // Compute compact, disciplined panel geometry (never overwhelms the viewport)
      const activeGroupCount = activeTab === "all" ? Math.max(groups.length, 1) : 1;
      const desiredWidth =
        effectiveView === "list"
          ? 588
          : activeGroupCount === 1
            ? Math.min(620, Math.max(420, visibleCards.length * 176))
            : Math.min(720, Math.max(460, 20 + activeGroupCount * 162 + (activeGroupCount - 1) * 10));
      const panelWidth = Math.min(720, window.innerWidth - 24, desiredWidth);
      const triggerRect = triggerRef.current ? triggerRef.current.getBoundingClientRect() : null;
      const triggerCenter = triggerRect ? triggerRect.left + triggerRect.width / 2 : window.innerWidth / 2;
      const panelLeft = Math.round(Math.min(Math.max(triggerCenter - panelWidth / 2, 12), window.innerWidth - panelWidth - 12));
      const panelBottom = triggerRect ? Math.round(window.innerHeight - triggerRect.top + 10) : 96;
      const maxH = Math.max(260, Math.min(404, window.innerHeight - panelBottom - 16));

      const panelStyle = {
        left: `${panelLeft}px`,
        bottom: `${panelBottom}px`,
        width: `${panelWidth}px`,
        height: `${maxH}px`,
        maxHeight: `${maxH}px`,
        transformOrigin: `50% calc(100% + ${panelBottom}px)`,
      };

      const panel = renderPickerPanel(h, {
        panelNodeRef,
        searchRef,
        cardRefs,
        dark,
        closing,
        themeMode,
        viewMode,
        effectiveView,
        narrow,
        panelStyle,
        query,
        activeTab,
        groups,
        cards,
        visibleCards,
        visibleKeys,
        pinnedCards,
        recentCards,
        pinSet,
        cursor,
        submenuOpen: Boolean(submenu),
        error,
        warnings,
        previewCard,
        previewRoute,
        totalRoutes: state.routes.length,
        msg,
        ownsCurrent,
        activeRouteOf,
        onQueryChange: (val) => {
          setQuery(val);
          setCursor(-1);
        },
        onTabChange: (tab) => {
          setActiveTab(tab);
          setCursor(-1);
          setSubmenu(null);
        },
        onViewChange: (mode) => prefsStore.setViewMode(mode),
        onCycleTheme: () => {
          const next =
            themeMode === "auto"
              ? "clock"
              : themeMode === "clock"
                ? "light"
                : themeMode === "light"
                  ? "dark"
                  : "auto";
          prefsStore.setThemeMode(next);
        },
        onClose: closePanel,
        onDismissBubble: () => setSubmenu(null),
        onHover: setHovered,
        onOpenCard: openCard,
        onTogglePin: (cardKey) => prefsStore.togglePin(cardKey),
      });

      const bubbleCard = submenu ? cardByKey.get(submenu.key) : null;
      const panelRect = panelNodeRef.current ? panelNodeRef.current.getBoundingClientRect() : null;
      const menu = submenu && bubbleCard
        ? renderDetailBubble(h, {
            card: bubbleCard,
            routeIndex: submenu.routeIndex,
            rect: submenu.rect,
            panelRect,
            dark,
            isAuto: themeMode === "auto",
            current,
            subCursor,
            locale,
            msg,
            onClose: () => setSubmenu(null),
            onSwitchRoute: (index, item) => {
              prefsStore.rememberRoute(bubbleCard.key, item);
              setSubCursor(0);
              setSubmenu((prev) => (prev ? { ...prev, routeIndex: index } : prev));
            },
            onSelectEffort: (route, effortId) => accept(bubbleCard, route, effortId),
          })
        : null;

      return h(
        "span",
        { ref: rootRef, style: { display: "inline-flex", marginLeft: "auto", ...themeVars } },
        triggerSlot,
        createPortal(
          h(
            react.Fragment,
            null,
            h("div", {
              className: "pcm-overlay",
              onMouseDown: () => {
                if (overlayAction(Boolean(submenu)) === "close-menu") setSubmenu(null);
                else closePanel();
              },
            }),
            panel,
            menu,
          ),
          document.body,
        ),
      );
    }

    /** Keeps a render crash inside the picker: the composer keeps working. */
    class PickerBoundary extends react.Component {
      constructor(props) {
        super(props);
        this.state = { failed: false };
      }

      static getDerivedStateFromError() {
        return { failed: true };
      }

      componentDidCatch(error) {
        try {
          console.error("[pcm] picker crashed:", error);
        } catch {
          /* ignore */
        }
        try {
          for (const node of document.querySelectorAll("[data-pcm-hidden]")) {
            node.style.visibility = "";
            node.removeAttribute("data-pcm-hidden");
          }
        } catch {
          /* ignore */
        }
      }

      render() {
        return this.state.failed ? null : this.props.children;
      }
    }

    /** Slot component wrapper so the boundary owns the picker subtree. */
    function GuardedPicker(props) {
      return h(PickerBoundary, null, h(PeriodicPicker, props));
    }

    // ─────────────────────────────────────────────────────────── plugin

    function apply(ctx) {
      trace("apply() entered");
      const msgOf = (error) => String(error && error.message ? error.message : error);
      let localeService = null;
      try {
        localeService = typeof ctx.get === "function" ? ctx.get("locale") : null;
      } catch {
        localeService = null;
      }

      const mountSeat = (scope, slotName, sessions, registry) => {
        const models = scope.modelDirectories;
        scope.slots.inject(slotName, () =>
          scope.slots.register(
            {
              name: slotName,
              id: "constellation-picker",
              ...(slotName === "conversation.input.model" ? { priority: -100 } : {}),
              inject: (sessionId) => {
                const directory = models.directoryFor(sessionId);
                let available = true;
                try {
                  available =
                    !sessions ||
                    typeof sessions.subagentAddress !== "function" ||
                    sessions.subagentAddress(sessionId) === undefined;
                } catch {
                  available = true;
                }
                return {
                  sessionId,
                  available,
                  directory: directory.store,
                  load: () => {
                    if (available) directory.load().catch(() => {});
                  },
                  select: (selection) => (available ? directory.select(selection) : Promise.resolve({ ok: true })),
                };
              },
            },
            (slotProps) =>
              h(GuardedPicker, {
                ...slotProps,
                seatMode: slotName === "conversation.input.model",
                registry,
                localeService,
              }),
          ),
        );
        trace("slot registered:", slotName);
      };

      try {
        ctx.inject(["slots", "modelDirectories", "sessions"], (scope) => {
          trace("services ready");
          let sessions = null;
          try {
            sessions = scope.sessions;
          } catch {
            sessions = null;
          }
          const registry = { seat: false };
          let dockMounted = false;
          const mountDock = () => {
            if (dockMounted) return;
            dockMounted = true;
            try {
              mountSeat(scope, "conversation.input.dock", sessions, registry);
            } catch (error) {
              trace("dock seat failed:", msgOf(error));
            }
          };
          try {
            mountSeat(scope, "conversation.input.model", sessions, registry);
            const awaitSeat = (attempt) => {
              setTimeout(() => {
                if (registry.seat || dockMounted) return;
                if (attempt >= 8) {
                  trace("model seat silent, falling back to dock");
                  mountDock();
                  return;
                }
                awaitSeat(attempt + 1);
              }, 750);
            };
            awaitSeat(0);
          } catch (error) {
            trace("model seat failed:", msgOf(error));
            mountDock();
          }
        });
      } catch (error) {
        trace("inject failed:", msgOf(error));
      }
    }

    exports.apply = apply;
    exports.inject = ["slots", "modelDirectories"];
    exports.PeriodicPicker = PeriodicPicker;
    return module.exports;
  },
});
