/**
 * GENERATED FILE — do not edit.
 * Source lives in src/; run `npm run build` (or `node build.mjs`) to regenerate.
 */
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
















window.__ModuleLoader__.load({
  id: "dsh-constellation-picker",
  factory: (require) => {
    "use strict";

        // ── src/core/vendor.js
    /**
     * Vendor branding — pure data + pure functions, no DOM, no React.
     *
     * Branding is presentation only. It colours a card and labels a group; it never
     * decides which card a model belongs to, so a new vendor needs no entry here to
     * show up correctly.
     */

    const brand = (label, icon, color, soft, ink) => ({ label, icon, color, soft, ink });

    /** Branding keyed by vendor id; `default` covers anything unknown. */
    const VENDORS = {
      "deepseek-account": brand("DeepSeek", "◈", "#4d6bfe", "#eef2ff", "#2b41c4"),
      "deepseek-official": brand("DeepSeek", "◈", "#4d6bfe", "#eef2ff", "#2b41c4"),
      deepseek: brand("DeepSeek", "◈", "#4d6bfe", "#eef2ff", "#2b41c4"),
      openai: brand("OpenAI", "✦", "#10a37f", "#e8faf4", "#0b7a5f"),
      gemini: brand("Gemini", "✧", "#8b5cf6", "#f2edff", "#6d3fe0"),
      google: brand("Gemini", "✧", "#8b5cf6", "#f2edff", "#6d3fe0"),
      kimi: brand("Kimi", "◉", "#0ea5c4", "#e6fbff", "#0a7f97"),
      moonshot: brand("Kimi", "◉", "#0ea5c4", "#e6fbff", "#0a7f97"),
      "moonshotai-cn": brand("Kimi", "◉", "#0ea5c4", "#e6fbff", "#0a7f97"),
      anthropic: brand("Claude", "❋", "#d97757", "#fdf0e9", "#b4532f"),
      "claude-account": brand("Claude", "❋", "#d97757", "#fdf0e9", "#b4532f"),
      workbuddy: brand("WorkBuddy", "◇", "#f59e0b", "#fff7e6", "#b45309"),
      "workbuddy-ai": brand("WorkBuddy", "◇", "#f59e0b", "#fff7e6", "#b45309"),
      "workbuddy-global": brand("WorkBuddy Global", "◇", "#f59e0b", "#fff7e6", "#b45309"),
      magpie: brand("Magpie", "♬", "#d946ef", "#fdf4ff", "#a21caf"),
      "magpie-responses": brand("Magpie", "♬", "#d946ef", "#fdf4ff", "#a21caf"),
      qoder: brand("Qoder", "◈", "#0f766e", "#e6fbf8", "#115e59"),
      "qoder-cn": brand("Qoder", "◈", "#0f766e", "#e6fbf8", "#115e59"),
      zhipu: brand("GLM", "▣", "#0d9488", "#e6fbf8", "#0f766e"),
      "minimax-cn": brand("MiniMax", "◈", "#e11d48", "#ffeef2", "#be123c"),
      codex: brand("Codex", "✦", "#10a37f", "#e8faf4", "#0b7a5f"),
      relay: brand("Relay", "◇", "#64748b", "#f1f5f9", "#475569"),
      xiaomi: brand("MiMo", "◐", "#65a30d", "#f4fbe6", "#4d7c0f"),
      default: brand("Provider", "◇", "#64748b", "#f1f5f9", "#475569"),
    };

    /**
     * Resolve a provider to its branding: exact id, then the provider's own name.
     *
     * Deliberately no substring matching. `workbuddy-ai` and `workbuddy-global` are
     * different services and must never borrow each other's entry by accident; an
     * unlisted id falls through to the default carrying the host's own name.
     */
    function vendorOf(providerId, providerName) {
      const key = String(providerId || "").toLowerCase();
      // Never match a substring: `workbuddy-global` must not resolve to WorkBuddy
      // through an `.includes("workbuddy")` test.
      const known = Object.hasOwn(VENDORS, key) ? VENDORS[key] : null;
      if (known) return known;
      return { ...VENDORS.default, label: providerName || key || "Provider" };
    }

    // ── src/core/i18n.js
    /**
     * Lightweight bilingual i18n (zh / en) synced with DSH's `locale` service.
     * Pure functions, zero external dependencies.
     */

    const MESSAGES = {
      zh: {
        pickerTitle: "模型选择器",
        selectModel: "请选择模型",
        dialogLabel: "模型能力矩阵",
        searchPlaceholder: "搜索模型、厂商或渠道…",
        clearSearch: "清空搜索",
        close: "关闭",
        backToList: "返回模型列表",
        allProviders: "全部",
        pinnedTab: "已收藏",
        recentTab: "最近使用",
        pinModel: "收藏模型",
        unpinModel: "取消收藏",
        viewMatrix: "矩阵视图",
        viewList: "列表视图",
        themePrefix: "主题",
        themeAuto: "跟随 DSH 主题",
        themeClock: "跟随系统时间",
        themeLight: "白昼",
        themeDark: "黑夜",
        fixedDepth: "固定深度",
        defaultDepth: "默认",
        customBudget: "自定义推理预算",
        depthCount: (n) => `${n} 档思考`,
        routeCount: (n) => `${n} 线路`,
        routesHeading: "可用线路",
        reasoningHeading: "思考深度",
        rateLabel: (r) => `倍率 ${r}`,
        currentBadge: "当前",
        switchFailed: "切换失败",
        emptySearch: "没有匹配的模型，换个关键词试试",
        emptySearchTitle: "未找到匹配模型",
        emptyCatalog: "目录里暂无可显示的模型",
        emptyCatalogTitle: "暂无可用模型",
        noPinned: "点击任意模型右上角星标即可固定到这里",
        noPinnedTitle: "还没有收藏的模型",
        browseAll: "浏览全部模型",
        loadingCatalog: "正在加载模型目录…",
        summary: (g, c, r) => `${g} 厂商 · ${c} 模型 · ${r} 线路`,
        hintNavigate: "移动",
        hintConfirm: "确认",
        hintDismiss: "返回",
        effortSub: {
          off: "关闭思考",
          minimal: "极速响应",
          low: "极速响应",
          medium: "平衡速度与推理",
          high: "深度思考",
          xhigh: "超高推理预算",
          max: "最大推理预算",
          extra: "最大推理预算",
        },
      },
      en: {
        pickerTitle: "Model Picker",
        selectModel: "Select model",
        dialogLabel: "Model Constellation Picker",
        searchPlaceholder: "Search models, providers, channels…",
        clearSearch: "Clear search",
        close: "Close",
        backToList: "Back to models",
        allProviders: "All",
        pinnedTab: "Pinned",
        recentTab: "Recent",
        pinModel: "Pin model",
        unpinModel: "Unpin model",
        viewMatrix: "Matrix view",
        viewList: "List view",
        themePrefix: "Theme",
        themeAuto: "Follow DSH theme",
        themeClock: "Follow local time",
        themeLight: "Light",
        themeDark: "Dark",
        fixedDepth: "Fixed depth",
        defaultDepth: "Default",
        customBudget: "Custom reasoning budget",
        depthCount: (n) => `${n} depths`,
        routeCount: (n) => `${n} routes`,
        routesHeading: "Routes",
        reasoningHeading: "Reasoning depth",
        rateLabel: (r) => `Rate ${r}`,
        currentBadge: "Active",
        switchFailed: "Failed to switch model",
        emptySearch: "No matching models — try another query",
        emptySearchTitle: "No matching models",
        emptyCatalog: "No models available in catalog",
        emptyCatalogTitle: "Catalog is empty",
        noPinned: "Click the star on any model to pin it here",
        noPinnedTitle: "No pinned models yet",
        browseAll: "Browse all models",
        loadingCatalog: "Loading model catalog…",
        summary: (g, c, r) => `${g} providers · ${c} models · ${r} routes`,
        hintNavigate: "Navigate",
        hintConfirm: "Select",
        hintDismiss: "Close",
        effortSub: {
          off: "Reasoning off",
          minimal: "Fastest response",
          low: "Quick response",
          medium: "Balanced speed & depth",
          high: "Deep reasoning",
          xhigh: "Extended reasoning budget",
          max: "Maximum reasoning budget",
          extra: "Maximum reasoning budget",
        },
      },
    };

    /**
     * Normalize a locale tag (`zh-CN`, `en-US`, etc.) to `"zh"` or `"en"`.
     * @param {string | null | undefined} tag
     * @returns {"zh" | "en"}
     */
    function normalizeLocale(tag) {
      const s = String(tag || "").toLowerCase();
      if (s.startsWith("en")) return "en";
      if (s.startsWith("zh")) return "zh";
      return "zh";
    }

    /**
     * Read active locale from DSH's locale service, falling back to `<html lang>`
     * and `navigator.language`.
     */
    function resolveLocale(localeService, doc, nav) {
      try {
        const snap = localeService && typeof localeService.getSnapshot === "function" ? localeService.getSnapshot() : null;
        if (snap && snap.active) return normalizeLocale(snap.active);
      } catch {
        /* ignore */
      }
      const htmlLang = doc?.documentElement?.getAttribute?.("lang") || doc?.documentElement?.lang || "";
      if (htmlLang) return normalizeLocale(htmlLang);
      if (nav && nav.language) return normalizeLocale(nav.language);
      return "zh";
    }

    /**
     * Get the message dictionary for a locale (`"zh"` or `"en"`).
     * @param {string} [locale]
     */
    function getMessages(locale = "zh") {
      return MESSAGES[normalizeLocale(locale)] || MESSAGES.zh;
    }

    // ── src/core/reasoning.js


    /**
     * Reasoning-effort mapping — pure functions, keyed by the vendor's own name.
     */

    const BARS = new Map([
      ["off", 0],
      ["minimal", 1],
      ["low", 2],
      ["medium", 3],
      ["high", 4],
      ["xhigh", 5],
      ["max", 5],
      ["extra", 5],
    ]);

    /** Gateways offer up to five levels (`low…xhigh, max`); never truncate to four. */
    const MAX_ROWS = 6;

    /**
     * Map a model's advertised efforts into display rows.
     *
     * The label is always the vendor's own name, and the description comes from
     * that name — a level's meaning never depends on where it sits in the list.
     *
     * @param {{ reasoning?: { efforts?: { id: string, name: string }[] } }} choice
     * @param {string} [locale]
     * @returns {{ id?: string, label: string, sub: string, bars: number }[]}
     */
    function effortsOf(choice, locale = "zh") {
      const msg = getMessages(locale);
      const efforts = (choice?.reasoning?.efforts || []).slice(0, MAX_ROWS);
      return efforts.map((effort, index) => {
        const name = String(effort.name ?? "");
        const key = name.toLowerCase();
        const knownBars = BARS.has(key) ? BARS.get(key) : null;
        const knownSub = msg.effortSub && Object.hasOwn(msg.effortSub, key) ? msg.effortSub[key] : null;
        return {
          id: effort.id,
          label: name,
          sub: knownSub || msg.customBudget,
          // Unknown names still need a bar count that grows with position.
          bars: knownBars !== null ? Math.min(knownBars, 4) : Math.max(1, Math.round(((index + 1) / efforts.length) * 4)),
        };
      });
    }

    /**
     * Human label for the currently selected effort (falls back to the raw id).
     * @param {{ reasoning?: { efforts?: { id: string, name: string }[], defaultEffort?: string } } | null} choice
     * @param {string|undefined} effortId
     * @param {string} [locale]
     */
    function effortLabel(choice, effortId, locale = "zh") {
      const msg = getMessages(locale);
      const efforts = choice?.reasoning?.efforts || [];
      if (!efforts.length) return msg.fixedDepth;
      const id = effortId !== undefined ? effortId : choice.reasoning.defaultEffort;
      if (id === undefined) return msg.defaultDepth;
      const found = efforts.find((effort) => effort.id === id);
      return found ? found.name : String(id);
    }

    // ── src/core/catalog.js
    /**
     * Catalog derivation — turns the DSH model directory into the shapes the UI
     * renders. Pure functions: no React, no DOM, no DSH imports.
     *
     * Three layers, and the split is the whole design:
     *
     *   route   one directory entry, exactly as the host listed it. Never merged,
     *           never dropped: every entry is a value the host accepts.
     *   card    the same model reached several ways. Cards merge by model name;
     *           each route keeps its own service, billing and reasoning depths.
     *   group   cards grouped by the provider that owns their preferred route.
     *
     * Grouping is by provider because a provider is the one thing the host states
     * as fact. Nothing here decides whether two services are "the same upstream" —
     * that question has no stable answer, so it is not asked.
     */


    const SEPARATOR = "·";

    /**
     * A billing multiplier a gateway appends to some model names: `x8.00`, `×4`,
     * `0.29x`. It is a price hint, never an identity and never a group.
     */
    const RATE = /^(?:[×x]\s*\d+(?:\.\d+)?|\d+(?:\.\d+)?\s*[×x])$/i;

    /** True when a label segment is only a billing multiplier. */
    const isRateLabel = (text) => RATE.test(String(text || "").trim());

    /**
     * Split a gateway display name into its parts. Magpie names models
     * `<model> · <route label>` and appends `· x4.00` for a priced tier:
     * `Hy4 · WorkBuddy · x4.00` → `{ name: "Hy4", label: "WorkBuddy", rate: "x4.00" }`.
     * @param {unknown} raw
     * @returns {{ name: string, label: string, rate: string }}
     */
    function splitName(raw) {
      const parts = String(raw ?? "")
        .split(SEPARATOR)
        .map((part) => part.trim())
        .filter(Boolean);
      let rate = "";
      if (parts.length > 1 && isRateLabel(parts[parts.length - 1])) rate = parts.pop();
      if (!parts.length) return { name: "", label: "", rate: "" };
      return { name: parts[0], label: parts.length > 1 ? parts[parts.length - 1] : "", rate };
    }

    /** `workbuddy/glm-5.4` → `workbuddy`; ids without a slash have no channel. */
    const channelOf = (id) => {
      const cut = id.indexOf("/");
      return cut > 0 ? id.slice(0, cut) : "";
    };

    /**
     * Identity of a model, ignoring punctuation and case: `DeepSeek V4 Pro`,
     * `DeepSeek-V4-Pro` and `deepseek v4 pro` are one model.
     *
     * The host controls display names, so two entries that are the same model can
     * carry different names. This normalisation is the only matching done, and it
     * is deliberately not a similarity score: `DeepSeek V4 Pro` and
     * `DeepSeek V4.1 Pro` must stay apart.
     */
    function modelKey(name) {
      return String(name || "")
        .toLowerCase()
        .replace(/[^0-9a-z\u4e00-\u9fff]+/g, "");
    }

    /**
     * Flatten `{ groups: [{ id, name, models }] }` into routes. One directory
     * entry in, one route out — nothing is merged or filtered here.
     * @param {{ id: string, name?: string, models?: any[] }[]} groups
     */
    function toRoutes(groups) {
      const out = [];
      for (const group of groups || []) {
        const providerName = group.id === "deepseek-account" ? "DeepSeek 账号" : group.name || group.id;
        for (const model of group.models || []) {
          const id = String(model?.id || "");
          const { name, rate } = splitName(model?.name || id);
          out.push({
            provider: group.id,
            providerName,
            model: id,
            name: name || id,
            channel: channelOf(id),
            rate,
            reasoning: model?.reasoning,
            vendor: vendorOf(group.id, group.name),
          });
        }
      }
      return out;
    }

    /**
     * Merge routes that are the same model into one card.
     *
     * The card's identity is its name; every route keeps its own provider, model
     * id, channel, rate and reasoning depths, so nothing is lost by merging and
     * nothing is guessed to make it happen.
     * @param {ReturnType<typeof toRoutes>} routes
     */
    function toCards(routes) {
      const order = [];
      const map = new Map();
      for (const route of routes) {
        const key = modelKey(route.name);
        if (!map.has(key)) {
          map.set(key, { key, name: route.name, vendor: route.vendor, routes: [] });
          order.push(key);
        }
        map.get(key).routes.push(route);
      }
      return order.map((key) => {
        const card = map.get(key);
        // The same provider/model listed twice is one route, not two chips.
        const seen = new Set();
        card.routes = card.routes.filter((route) => {
          const id = `${route.provider}/${route.model}`;
          if (seen.has(id)) return false;
          seen.add(id);
          return true;
        });
        return card;
      });
    }

    /**
     * Group cards by the provider that owns their first route.
     *
     * A card merged across providers lives in the group of the route the host
     * listed first; its other routes stay visible on the card.
     * @param {ReturnType<typeof toCards>} cards
     */
    function toProviders(cards) {
      const order = [];
      const map = new Map();
      for (const card of cards) {
        const first = card.routes[0];
        if (!first) continue;
        if (!map.has(first.provider)) {
          map.set(first.provider, { id: first.provider, name: first.providerName, vendor: first.vendor, cards: [] });
          order.push(first.provider);
        }
        map.get(first.provider).cards.push(card);
      }
      return order.map((id) => {
        const group = map.get(id);
        group.cards.sort((a, b) => a.name.localeCompare(b.name));
        return group;
      });
    }

    /**
     * Score how well a card matches space-separated query terms.
     * Returns -1 if any term fails to match; higher scores mean closer matches
     * (name prefix > name substring > vendor/channel/model-id substring).
     */
    function scoreCard(card, terms) {
      const nameLower = String(card.name || "").toLowerCase();
      const vendorLower = String(card.vendor?.label || "").toLowerCase();
      const routeMeta = card.routes
        .flatMap((route) => [route.providerName, route.channel, route.model, route.rate])
        .join(" ")
        .toLowerCase();
      const full = `${nameLower} ${vendorLower} ${routeMeta}`;

      let score = 0;
      for (const term of terms) {
        if (!full.includes(term)) return -1;
        if (nameLower === term) score += 100;
        else if (nameLower.startsWith(term)) score += 60;
        else if (nameLower.includes(term)) score += 35;
        else if (vendorLower.startsWith(term)) score += 20;
        else score += 10;
      }
      return score;
    }

    /**
     * Filter cards. Space-separated terms, every term must match somewhere in the
     * model's name, its services or its ids — `deepseek pro` matches
     * `DeepSeek V4 Pro` on any channel. Results are ranked by match relevance.
     * @param {ReturnType<typeof toCards>} cards
     * @param {string} query
     */
    function filterChoices(cards, query) {
      const terms = String(query || "")
        .toLowerCase()
        .split(/\s+/)
        .filter(Boolean);
      if (!terms.length) return cards;
      const scored = [];
      for (const card of cards) {
        const score = scoreCard(card, terms);
        if (score >= 0) scored.push({ card, score });
      }
      scored.sort((a, b) => b.score - a.score || a.card.name.localeCompare(b.card.name));
      return scored.map((entry) => entry.card);
    }

    /**
     * Providers the host could not list. A channel that fails to load simply has
     * no models, so without this the panel would look like nothing is connected.
     * @param {{ id?: string, name?: string, message?: string }[]} failures
     * @returns {{ id: string, text: string }[]}
     */
    function toWarnings(failures) {
      return (failures || []).map((failure) => {
        const id = String(failure?.id || "");
        const name = id === "deepseek-account" ? "DeepSeek 账号" : failure?.name || id || "未知来源";
        return { id, text: `${name} 加载失败：${failure?.message || "未知错误"}` };
      });
    }

    // ── src/core/preferences.js
    /**
     * Persistent user preferences — pins, recent models, remembered routes, and UI
     * modes. Pure logic around an injectable Storage-like backend so unit tests run
     * without a browser and sandboxed environments degrade cleanly to in-memory.
     */

    const STORAGE_KEY = "dsh-constellation-picker:prefs:v1";
    const MAX_RECENTS = 6;
    const MAX_ROUTES = 64;

    const VALID_THEME_MODES = new Set(["auto", "clock", "light", "dark"]);
    const VALID_VIEW_MODES = new Set(["list", "matrix"]);

    function defaultData() {
      return {
        pins: [],
        recents: [],
        routes: {},
        themeMode: "auto",
        viewMode: "list",
      };
    }

    function sanitize(raw) {
      const base = defaultData();
      if (!raw || typeof raw !== "object") return base;
      if (Array.isArray(raw.pins)) {
        base.pins = [...new Set(raw.pins.filter((item) => typeof item === "string" && item.length > 0))];
      }
      if (Array.isArray(raw.recents)) {
        base.recents = [...new Set(raw.recents.filter((item) => typeof item === "string" && item.length > 0))].slice(
          0,
          MAX_RECENTS,
        );
      }
      if (raw.routes && typeof raw.routes === "object" && !Array.isArray(raw.routes)) {
        const entries = Object.entries(raw.routes)
          .filter(([k, v]) => typeof k === "string" && k.length > 0 && typeof v === "string" && v.length > 0)
          .slice(-MAX_ROUTES);
        base.routes = Object.fromEntries(entries);
      }
      if (VALID_THEME_MODES.has(raw.themeMode)) base.themeMode = raw.themeMode;
      if (VALID_VIEW_MODES.has(raw.viewMode)) base.viewMode = raw.viewMode;
      return base;
    }

    /**
     * Stable identifier for a route inside a card.
     * @param {{ provider: string, model: string } | null | undefined} route
     */
    function routeIdOf(route) {
      return route ? `${route.provider}/${route.model}` : "";
    }

    /**
     * Create a lightweight preference store backed by `localStorage` (or a mock).
     * @param {{ getItem(k: string): string | null, setItem(k: string, v: string): void } | null} [storage]
     */
    function createPreferencesStore(storage) {
      const backend =
        storage !== undefined
          ? storage
          : (() => {
              try {
                return typeof window !== "undefined" && window.localStorage ? window.localStorage : null;
              } catch {
                return null;
              }
            })();

      let state = (() => {
        if (!backend) return defaultData();
        try {
          const text = backend.getItem(STORAGE_KEY);
          return text ? sanitize(JSON.parse(text)) : defaultData();
        } catch {
          return defaultData();
        }
      })();

      const listeners = new Set();

      const persist = () => {
        if (!backend) return;
        try {
          backend.setItem(STORAGE_KEY, JSON.stringify(state));
        } catch {
          /* quota or private mode must never break the picker */
        }
      };

      const commit = (next) => {
        state = next;
        persist();
        for (const listener of listeners) {
          try {
            listener();
          } catch {
            /* ignore subscriber errors */
          }
        }
      };

      return {
        getSnapshot: () => state,
        subscribe: (listener) => {
          listeners.add(listener);
          return () => listeners.delete(listener);
        },
        togglePin: (cardKey) => {
          if (!cardKey) return;
          const exists = state.pins.includes(cardKey);
          const pins = exists ? state.pins.filter((k) => k !== cardKey) : [cardKey, ...state.pins];
          commit({ ...state, pins });
        },
        isPinned: (cardKey) => state.pins.includes(cardKey),
        recordRecent: (cardKey) => {
          if (!cardKey) return;
          const recents = [cardKey, ...state.recents.filter((k) => k !== cardKey)].slice(0, MAX_RECENTS);
          commit({ ...state, recents });
        },
        rememberRoute: (cardKey, route) => {
          const id = typeof route === "string" ? route : routeIdOf(route);
          if (!cardKey || !id) return;
          const entries = Object.entries(state.routes).filter(([k]) => k !== cardKey);
          entries.push([cardKey, id]);
          commit({ ...state, routes: Object.fromEntries(entries.slice(-MAX_ROUTES)) });
        },
        preferredRouteId: (cardKey) => (cardKey && state.routes[cardKey]) || "",
        setThemeMode: (mode) => {
          if (!VALID_THEME_MODES.has(mode) || state.themeMode === mode) return;
          commit({ ...state, themeMode: mode });
        },
        setViewMode: (mode) => {
          if (!VALID_VIEW_MODES.has(mode) || state.viewMode === mode) return;
          commit({ ...state, viewMode: mode });
        },
      };
    }

    /**
     * Pick the active route for a card:
     *   1. The host's currently selected route (if it belongs to this card)
     *   2. The user's remembered route for this card (if still present in catalog)
     *   3. The first route listed by the host
     */
    function resolveCardRoute(card, current, rememberedRouteId = "") {
      if (!card || !Array.isArray(card.routes) || !card.routes.length) return null;
      if (current) {
        const active = card.routes.find((r) => r.provider === current.provider && r.model === current.model);
        if (active) return active;
      }
      if (rememberedRouteId) {
        const remembered = card.routes.find((r) => routeIdOf(r) === rememberedRouteId);
        if (remembered) return remembered;
      }
      return card.routes[0];
    }

    // ── src/core/positioning.js
    /** Pure geometry for the seat + panel, so the coordinate maths is testable. */

    /**
     * Seat box in the coordinate space that actually applies.
     * @param {{ left: number, top: number, width: number, height: number }} rect viewport rect
     * @param {{ transformed?: boolean, scrollX?: number, scrollY?: number }} ctx
     */
    function seatBox(rect, ctx = {}) {
      const transformed = ctx.transformed === true;
      const origin = ctx.origin || { x: 0, y: 0 };
      const scroll = ctx.scroll || (transformed ? { x: ctx.scrollX || 0, y: ctx.scrollY || 0 } : { x: 0, y: 0 });
      return {
        position: transformed ? "absolute" : "fixed",
        left: rect.left - origin.x + scroll.x,
        top: rect.top - origin.y + scroll.y,
        width: rect.width,
        height: rect.height,
      };
    }

    /**
     * Panel box: centred on the seat, clamped into the viewport, 12px above it.
     * @param {object} input
     */
    function panelBox(input) {
      const {
        rect,
        panelWidth,
        panelHeight = 420,
        viewportWidth,
        viewportHeight,
        gap = 12,
        margin = 14,
      } = input;
      const transformed = input.transformed === true;
      const origin = input.origin || { x: 0, y: 0 };
      const scroll = input.scroll || (transformed ? { x: input.scrollX || 0, y: input.scrollY || 0 } : { x: 0, y: 0 });
      const center = rect.left + rect.width / 2;
      const maxLeft = Math.max(margin, viewportWidth - panelWidth - margin);
      const left = Math.max(margin, Math.min(Math.round(center - panelWidth / 2), maxLeft));
      const bottomGap = Math.round(viewportHeight - rect.top + gap);
      const maxHeight = Math.max(320, viewportHeight - bottomGap - 16);
      if (transformed) {
        return {
          position: "absolute",
          left: left - origin.x + scroll.x,
          top: rect.top - origin.y + scroll.y - gap - panelHeight,
          bottom: null,
          maxHeight,
        };
      }
      return { position: "fixed", left, bottom: bottomGap, top: null, maxHeight };
    }

    /**
     * Origin of the containing block for an `absolute` child when <body> itself is
     * positioned: that is the body's **padding box**, i.e. its border-box rect
     * shifted by the border widths (clientLeft / clientTop). Padding does not move
     * the origin; the scroll offset is already baked into the rect.
     */
    function positionedBodyOrigin(bodyRect, bodyClient = { left: 0, top: 0 }) {
      return {
        origin: { x: bodyRect.left + (bodyClient.left || 0), y: bodyRect.top + (bodyClient.top || 0) },
        scroll: { x: 0, y: 0 },
      };
    }

    /**
     * Floating detail bubble geometry: anchored outside the panel's left/right edge
     * and pinned by `bottom` flush with the panel's bottom edge so variable-height
     * route lists can never push options off the bottom of the viewport.
     */
    function bubbleBox(input) {
      const {
        panelRect,
        rect,
        viewportWidth,
        viewportHeight,
        menuWidth = 276,
        gap = 10,
        margin = 12,
        maxBubbleHeight = 440,
      } = input;
      const anchor = panelRect || rect;
      const spaceRight = viewportWidth - anchor.right - margin;
      const spaceLeft = anchor.left - margin;
      const toRight = spaceRight >= menuWidth + gap || spaceRight >= spaceLeft;
      const rawLeft = toRight ? anchor.right + gap : anchor.left - menuWidth - gap;
      const left = Math.max(margin, Math.min(Math.round(rawLeft), viewportWidth - menuWidth - margin));

      const capHeight = Math.max(180, Math.min(maxBubbleHeight, viewportHeight - margin * 2));
      const anchorBottom = panelRect
        ? Math.max(margin, Math.round(viewportHeight - panelRect.bottom))
        : Math.max(margin, Math.round(viewportHeight - rect.bottom));
      const bottom = Math.min(anchorBottom, Math.max(margin, viewportHeight - capHeight - margin));
      const maxHeight = Math.max(180, Math.min(capHeight, viewportHeight - bottom - margin));

      return {
        left,
        bottom,
        maxHeight,
        origin: toRight ? "left bottom" : "right bottom",
      };
    }

    // ── src/core/burst.js
    /**
     * Bounded burst windows.
     *
     * A layout signal may open a frame window, but non-urgent signals (DOM churn,
     * streaming output) are rate-limited: they can extend a window at most `limit`
     * times, and must wait `cooldown` ms between windows. Urgent signals (user
     * interaction, transition end) always extend — they are rare and meaningful.
     */
    function createBurstGuard(limit = 3, cooldown = 800) {
      let extensions = 0;
      let until = -Infinity;
      return {
        /**
         * @param {number} now monotonic clock (performance.now)
         * @param {number} ms window length
         * @param {boolean} urgent bypasses the rate limit
         * @returns {number} the effective end timestamp
         */
        next(now, ms, urgent = true) {
          if (urgent) {
            until = Math.max(until, now + ms);
            extensions = 0;
            return until;
          }
          if (now < until) {
            if (extensions >= limit) return until;
            extensions += 1;
            until = Math.max(until, now + ms);
            return until;
          }
          if (now - until < cooldown) return until;
          extensions = 1;
          until = now + ms;
          return until;
        },
        reset() {
          extensions = 0;
          until = -Infinity;
        },
        get until() {
          return until;
        },
      };
    }

    // ── src/core/containing-block.js
    /**
     * Does anything up the chain create a containing block for `position: fixed`?
     * Only <html> and <body> matter in practice; deeper ancestors are irrelevant
     * because our portal is a direct child of <body>.
     */
    function detectContainingBlock(win, doc) {
      const check = (el) => {
        if (!el || typeof win.getComputedStyle !== "function") return false;
        const cs = win.getComputedStyle(el);
        if (!cs) return false;
        if (cs.transform && cs.transform !== "none") return true;
        if (cs.filter && cs.filter !== "none") return true;
        if (cs.perspective && cs.perspective !== "none") return true;
        const willChange = cs.willChange || "";
        if (/transform|filter|perspective/i.test(willChange)) return true;
        const contain = cs.contain || "";
        if (/paint|layout|strict|content/i.test(contain)) return true;
        return false;
      };
      return check(doc.documentElement) || check(doc.body);
    }

    // ── src/core/theme.js
    /** Time-of-day theme rule: dark from 18:00 to 05:59, light from 06:00 to 17:59. */
    const DARK_FROM_HOUR = 18;
    const LIGHT_FROM_HOUR = 6;

    /**
     * @param {number} hour 0–23 local hour
     * @returns {boolean} true when the clock mode should use the dark palette
     */
    function clockDark(hour) {
      const h = Math.floor(Number(hour));
      if (!Number.isFinite(h)) return false;
      return h >= DARK_FROM_HOUR || h < LIGHT_FROM_HOUR;
    }

    /** Which palette the clock mode wants right now. */
    function clockDarkNow(date = new Date()) {
      return clockDark(date.getHours());
    }

    const DARK_CLASS = /(?:^|\s)(?:theme[-_]?dark|dark)(?:\s|$)/i;
    const LIGHT_CLASS = /(?:^|\s)(?:theme[-_]?light|light)(?:\s|$)/i;

    /**
     * Parse a CSS color into 0–1 luminance, or null when it is unknown/transparent.
     * @param {string} color
     */
    function colorLuminance(color) {
      const match = /rgba?\(\s*(\d+)[,\s]+(\d+)[,\s]+(\d+)/i.exec(color || "");
      if (!match) return null;
      const alpha = /rgba\([^)]*,\s*([\d.]+)\s*\)/i.exec(color || "");
      if (alpha && Number(alpha[1]) < 0.2) return null;
      const [r, g, b] = [Number(match[1]), Number(match[2]), Number(match[3])];
      return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    }

    /**
     * Resolve the *host's* effective theme — not the OS preference.
     *
     * Order: explicit theme attributes → theme class names → background luminance
     * of the nearest opaque ancestor. Returns `{ dark, source }` so callers can log
     * or test which signal won.
     *
     * @param {Document} doc
     * @param {Window} win
     */
    function resolveTheme(doc, win) {
      const root = doc?.documentElement;
      const body = doc?.body;
      // DeepSeek Harness marks dark theme directly via `body[data-ds-dark-theme]`.
      for (const el of [body, root]) {
        if (el?.hasAttribute?.("data-ds-dark-theme")) {
          const val = (el.getAttribute?.("data-ds-dark-theme") || "").toLowerCase();
          if (val !== "false" && val !== "0") return { dark: true, source: "attribute" };
        }
      }
      const attrOf = (el) => (el?.getAttribute?.("data-theme") || el?.getAttribute?.("data-color-mode") || "").toLowerCase();
      for (const el of [root, body]) {
        const attr = attrOf(el);
        if (attr.includes("dark")) return { dark: true, source: "attribute" };
        if (attr.includes("light")) return { dark: false, source: "attribute" };
      }
      const classes = `${root?.className || ""} ${body?.className || ""}`;
      if (DARK_CLASS.test(classes)) return { dark: true, source: "class" };
      if (LIGHT_CLASS.test(classes)) return { dark: false, source: "class" };

      const styleOf = (el) => {
        try {
          return win?.getComputedStyle ? win.getComputedStyle(el) : null;
        } catch {
          return null;
        }
      };
      let host = body;
      for (let depth = 0; depth < 8 && host; depth += 1) {
        const lum = colorLuminance(styleOf(host)?.backgroundColor);
        if (lum !== null) return { dark: lum < 0.5, source: "background" };
        host = host.parentElement;
      }
      const rootLum = colorLuminance(styleOf(root)?.backgroundColor);
      if (rootLum !== null) return { dark: rootLum < 0.5, source: "background" };
      return { dark: false, source: "default" };
    }

    // ── src/core/interaction.js
    /**
     * Layered dismissal: a click outside the tier bubble should only pop the bubble
     * when one is open — the model matrix must stay on screen.
     */
    function overlayAction(hasSubmenu) {
      return hasSubmenu ? "close-menu" : "close-panel";
    }

    /**
     * Decide what a mousedown means, given which region it landed in.
     *
     * - `menu`   the tier bubble itself            → keep everything open
     * - `panel`  the model matrix, bubble closed   → normal interaction
     * - `panel`  the model matrix, bubble open     → close only the bubble
     * - `outside` everything else                   → close the panel
     *
     * @param {"menu"|"panel"|"outside"} region
     * @param {boolean} hasSubmenu
     */
    function dismissAction(region, hasSubmenu) {
      if (region === "menu") return "none";
      if (region === "panel") return hasSubmenu ? "close-menu" : "none";
      return "close-panel";
    }

    // ── src/adapter/controller.js
    /**
     * Framework-agnostic picker controller.
     *
     * Anything that can render a list can drive this: React, Vue, Svelte, plain DOM.
     * It owns catalog derivation and selection; it knows nothing about styling.
     */


    /**
     * @param {object} options
     * @param {{ subscribe(fn: () => void): () => void, getSnapshot(): any }} options.directory
     *        DSH model-directory store (or any store with the same shape).
     * @param {(selection: { provider: string, model: string, reasoningEffort?: string }) => Promise<any>} options.select
     * @param {() => void} [options.load]
     */
    function createPickerController({ directory, select, load }) {
      let lastState = null;
      let lastSnapshot = null;

      /**
       * Stable snapshot: the same directory state always returns the same object,
       * which is what `useSyncExternalStore` requires. React calls this several
       * times per render pass, so the identity check is the only recompute gate.
       */
      function getSnapshot() {
        const state = directory.getSnapshot();
        if (state === lastState && lastSnapshot) return lastSnapshot;
        const routes = toRoutes(state?.groups || []);
        const cards = toCards(routes);
        lastState = state;
        lastSnapshot = {
          status: state?.status ?? "ready",
          error: state?.error ?? null,
          groups: state?.groups || [],
          failures: state?.failures || [],
          current: state?.current ?? null,
          routes,
          cards,
          providers: toProviders(cards),
        };
        return lastSnapshot;
      }

      return {
        getSnapshot,
        // Bound once: React re-subscribes whenever the function identity changes.
        subscribe: directory.subscribe.bind(directory),
        load: () => {
          if (typeof load === "function") load();
        },
        filter: (query) => filterChoices(getSnapshot().cards, query),
        /**
         * Switch model. Pass `effortId` only when the caller picked a depth; models
         * without advertised efforts are switched with their default.
         */
        select: (route, effortId) =>
          select({
            provider: route.provider,
            model: route.model,
            ...(effortId !== undefined ? { reasoningEffort: effortId } : {}),
          }),
      };
    }

    // ── src/ui/styles.js
    /**
     * Stylesheet for Model Constellation Picker.
     *
     * Disciplined, restrained floating command palette:
     * - Single elevated container layer (no nested bordered boxes)
     * - One brand accent color; vendor identity carried by a 6px dot
     * - Three font sizes (13px / 12.5px / 11px) with tabular numerals
     * - Concentric border radii (outer 16px / pad 8px -> inner 8px)
     * - Full-contrast foreground text on soft tinted pills/banners
     */

    const PCM_CSS = `
    /* ── tokens ─────────────────────────────────────────────────────────────── */
    .pcm-panel, .pcm-menu {
      --pcm-font: var(--dsw-font-family, var(--dsh-font-sans, ui-sans-serif, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif));
      --pcm-ease: cubic-bezier(0.22, 1, 0.36, 1);
      font-family: var(--pcm-font);
      box-sizing: border-box;
      -webkit-font-smoothing: antialiased;
    }
    .pcm-panel *, .pcm-menu * { box-sizing: border-box; }

    /* Light surface palette */
    .pcm-panel.light, .pcm-menu.light {
      --pcm-surface: rgba(255, 255, 255, 0.96);
      --pcm-surface-sub: rgba(15, 23, 42, 0.032);
      --pcm-surface-hover: rgba(15, 23, 42, 0.055);
      --pcm-surface-active: rgba(37, 99, 235, 0.1);
      --pcm-fg: #0f172a;
      --pcm-fg-2: #475569;
      --pcm-fg-muted: #64748b;
      --pcm-hairline: rgba(15, 23, 42, 0.07);
      --pcm-accent: var(--dsw-alias-state-business-primary, #2563eb);
      --pcm-accent-ring: rgba(37, 99, 235, 0.35);
      --pcm-star: #d97706;
      --pcm-bar: rgba(15, 23, 42, 0.14);
      --pcm-shadow: 0 0 0 1px rgba(15, 23, 42, 0.06), 0 12px 32px -6px rgba(15, 23, 42, 0.14), 0 2px 6px rgba(15, 23, 42, 0.04);
      --pcm-shadow-menu: 0 0 0 1px rgba(15, 23, 42, 0.07), 0 14px 36px -6px rgba(15, 23, 42, 0.18), 0 2px 6px rgba(15, 23, 42, 0.05);
      --pcm-scroll: rgba(15, 23, 42, 0.16);
      --pcm-err-bg: rgba(239, 68, 68, 0.09);
      --pcm-err-dot: #dc2626;
      --pcm-warn-bg: rgba(245, 158, 11, 0.11);
      --pcm-warn-dot: #d97706;
      --pcm-sk: rgba(15, 23, 42, 0.06);
      --pcm-sk-hi: rgba(15, 23, 42, 0.03);
    }

    /* Dark surface palette */
    .pcm-panel.dark, .pcm-menu.dark {
      --pcm-surface: rgba(22, 24, 29, 0.96);
      --pcm-surface-sub: rgba(255, 255, 255, 0.038);
      --pcm-surface-hover: rgba(255, 255, 255, 0.07);
      --pcm-surface-active: rgba(122, 170, 255, 0.14);
      --pcm-fg: #f1f5f9;
      --pcm-fg-2: #cbd5e1;
      --pcm-fg-muted: #8b95a7;
      --pcm-hairline: rgba(255, 255, 255, 0.075);
      --pcm-accent: var(--dsw-alias-state-business-primary, #7aaaff);
      --pcm-accent-ring: rgba(122, 170, 255, 0.42);
      --pcm-star: #fbbf24;
      --pcm-bar: rgba(255, 255, 255, 0.16);
      --pcm-shadow: 0 0 0 1px rgba(255, 255, 255, 0.08), 0 16px 40px -8px rgba(0, 0, 0, 0.48), 0 2px 8px rgba(0, 0, 0, 0.24);
      --pcm-shadow-menu: 0 0 0 1px rgba(255, 255, 255, 0.09), 0 18px 44px -8px rgba(0, 0, 0, 0.56), 0 2px 8px rgba(0, 0, 0, 0.28);
      --pcm-scroll: rgba(255, 255, 255, 0.16);
      --pcm-err-bg: rgba(239, 68, 68, 0.15);
      --pcm-err-dot: #f87171;
      --pcm-warn-bg: rgba(245, 158, 11, 0.15);
      --pcm-warn-dot: #fbbf24;
      --pcm-sk: rgba(255, 255, 255, 0.07);
      --pcm-sk-hi: rgba(255, 255, 255, 0.03);
    }

    /* ── trigger chip ───────────────────────────────────────────────────────── */
    .pcm-trigger {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 30px;
      padding: 0 11px 0 9px;
      border-radius: 999px;
      corner-shape: round;
      border: 1px solid var(--pcm-bd, rgba(15, 23, 42, 0.1));
      background: var(--pcm-bg, #ffffff);
      color: var(--pcm-fg, #334155);
      font-size: 12px;
      font-weight: 500;
      font-family: var(--dsw-font-family, var(--dsh-font-sans, ui-sans-serif, system-ui, sans-serif));
      cursor: pointer;
      white-space: nowrap;
      max-width: 100%;
      transition: background-color 140ms cubic-bezier(0.22, 1, 0.36, 1),
                  border-color 140ms cubic-bezier(0.22, 1, 0.36, 1),
                  color 140ms cubic-bezier(0.22, 1, 0.36, 1),
                  transform 110ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .pcm-trigger:hover,
    .pcm-trigger[aria-expanded="true"] {
      border-color: var(--pcm-hoverbd, rgba(37, 99, 235, 0.4));
      color: var(--pcm-hoverfg, #1d4ed8);
      background: var(--pcm-hoverbg, #f8fafc);
    }
    .pcm-trigger:active {
      transform: scale(0.98);
    }
    .pcm-trigger:focus-visible {
      outline: 2px solid var(--dsw-focus-ring-color, #2563eb);
      outline-offset: 2px;
    }
    .pcm-trigger .pcm-dot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      corner-shape: round;
      flex: 0 0 auto;
    }
    .pcm-trigger .nm {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      min-width: 0;
    }
    .pcm-trigger .effort {
      color: var(--pcm-effort-fg, #64748b);
      font-weight: 400;
      flex: 0 0 auto;
    }
    .pcm-trigger .caret {
      display: inline-flex;
      align-items: center;
      color: var(--pcm-effort-fg, #94a3b8);
      flex: 0 0 auto;
      transition: transform 160ms cubic-bezier(0.22, 1, 0.36, 1);
    }
    .pcm-trigger[aria-expanded="true"] .caret {
      transform: rotate(180deg);
    }
    .pcm-seat {}

    /* ── overlay & main floating popover (single container layer) ───────────── */
    .pcm-overlay {
      position: fixed;
      inset: 0;
      z-index: 1080;
      background: transparent;
    }
    .pcm-panel {
      position: fixed;
      z-index: 1081;
      width: min(588px, calc(100vw - 24px));
      height: 404px;
      max-height: min(404px, calc(100vh - 96px));
      overflow: hidden;
      display: flex;
      flex-direction: column;
      border-radius: 16px;
      background: var(--pcm-surface);
      backdrop-filter: blur(20px) saturate(135%);
      -webkit-backdrop-filter: blur(20px) saturate(135%);
      color: var(--pcm-fg);
      box-shadow: var(--pcm-shadow);
      transform-origin: bottom center;
      animation: pcm-pop 180ms var(--pcm-ease) both;
    }
    .pcm-panel.is-closing {
      animation: pcm-close 130ms var(--pcm-ease) both;
      pointer-events: none;
    }
    @keyframes pcm-pop {
      from { opacity: 0; transform: translateY(6px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    @keyframes pcm-close {
      from { opacity: 1; transform: translateY(0) scale(1); }
      to { opacity: 0; transform: translateY(4px) scale(0.985); }
    }

    /* ── command search header ──────────────────────────────────────────────── */
    .pcm-topbar {
      display: flex;
      align-items: center;
      gap: 8px;
      height: 46px;
      padding: 0 10px 0 14px;
      border-bottom: 1px solid var(--pcm-hairline);
      flex: 0 0 auto;
    }
    .pcm-search-wrap {
      position: relative;
      flex: 1 1 auto;
      min-width: 0;
      display: flex;
      align-items: center;
      gap: 8px;
    }
    .pcm-search-ic {
      color: var(--pcm-fg-muted);
      display: inline-flex;
      flex: 0 0 auto;
      pointer-events: none;
      transition: color 140ms var(--pcm-ease);
    }
    .pcm-topbar:focus-within .pcm-search-ic {
      color: var(--pcm-accent);
    }
    .pcm-search-wrap input {
      width: 100%;
      min-width: 0;
      height: 34px;
      padding: 0 38px 0 0;
      border: 0;
      background: transparent;
      color: var(--pcm-fg);
      font-size: 13px;
      line-height: 20px;
      font-family: inherit;
      outline: none;
    }
    .pcm-search-wrap input::placeholder {
      color: var(--pcm-fg-muted);
    }
    .pcm-kbd {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      min-width: 20px;
      height: 18px;
      padding: 0 5px;
      border-radius: 4px;
      background: var(--pcm-surface-sub);
      color: var(--pcm-fg-muted);
      font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;
      font-size: 11px;
      font-weight: 500;
      line-height: 1;
      font-variant-numeric: tabular-nums;
      pointer-events: none;
      user-select: none;
    }
    .pcm-kbd-esc {
      position: absolute;
      right: 0;
      font-size: 11px;
    }
    .pcm-search-clear {
      position: absolute;
      right: -2px;
      width: 28px;
      height: 28px;
      border: 0;
      border-radius: 6px;
      background: transparent;
      color: var(--pcm-fg-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      transition: background-color 120ms var(--pcm-ease), color 120ms var(--pcm-ease);
    }
    .pcm-search-clear:hover {
      background: var(--pcm-surface-hover);
      color: var(--pcm-fg);
    }

    .pcm-actions {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      flex: 0 0 auto;
    }
    .pcm-seg {
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 2px;
      border-radius: 8px;
      background: var(--pcm-surface-sub);
    }
    .pcm-seg-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 28px;
      height: 26px;
      border: 0;
      border-radius: 6px;
      background: transparent;
      color: var(--pcm-fg-muted);
      cursor: pointer;
      padding: 0;
      transition: background-color 120ms var(--pcm-ease), color 120ms var(--pcm-ease);
    }
    .pcm-seg-btn:hover {
      color: var(--pcm-fg);
    }
    .pcm-seg-btn.on {
      background: var(--pcm-surface);
      color: var(--pcm-fg);
      box-shadow: 0 1px 2px rgba(0, 0, 0, 0.12);
    }
    .pcm-icon-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 30px;
      height: 30px;
      border: 0;
      border-radius: 7px;
      background: transparent;
      color: var(--pcm-fg-muted);
      cursor: pointer;
      padding: 0;
      transition: background-color 120ms var(--pcm-ease), color 120ms var(--pcm-ease);
    }
    .pcm-icon-btn:hover {
      background: var(--pcm-surface-hover);
      color: var(--pcm-fg);
    }
    .pcm-icon-btn:focus-visible,
    .pcm-seg-btn:focus-visible,
    .pcm-search-clear:focus-visible,
    .pcm-pill:focus-visible,
    .pcm-empty-cta:focus-visible {
      outline: 2px solid var(--pcm-accent);
      outline-offset: 1px;
    }

    /* ── banners (full-contrast text on semantic tint + icon) ───────────────── */
    .pcm-banners {
      padding: 8px 12px 0;
      display: flex;
      flex-direction: column;
      gap: 6px;
      flex: 0 0 auto;
    }
    .pcm-err, .pcm-warn {
      display: flex;
      align-items: center;
      gap: 8px;
      padding: 7px 10px;
      border-radius: 8px;
      font-size: 11px;
      font-weight: 500;
      line-height: 1.4;
      color: var(--pcm-fg);
    }
    .pcm-err { background: var(--pcm-err-bg); }
    .pcm-err svg { color: var(--pcm-err-dot); flex: 0 0 auto; }
    .pcm-warn { background: var(--pcm-warn-bg); }
    .pcm-warn svg { color: var(--pcm-warn-dot); flex: 0 0 auto; }

    /* ── horizontal vendor filter dock (borderless tinted pills + scroll fade) ─ */
    .pcm-dock {
      display: flex;
      align-items: center;
      gap: 4px;
      padding: 8px 12px;
      overflow-x: auto;
      overflow-y: hidden;
      flex: 0 0 auto;
      scrollbar-width: none;
      -webkit-mask-image: linear-gradient(90deg, #000 0%, #000 calc(100% - 20px), transparent 100%);
      mask-image: linear-gradient(90deg, #000 0%, #000 calc(100% - 20px), transparent 100%);
    }
    .pcm-dock::-webkit-scrollbar { display: none; }
    .pcm-pill {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      height: 28px;
      padding: 0 10px;
      border-radius: 999px;
      corner-shape: round;
      border: 0;
      background: transparent;
      color: var(--pcm-fg-2);
      font-size: 11px;
      font-weight: 500;
      font-family: inherit;
      white-space: nowrap;
      cursor: pointer;
      flex: 0 0 auto;
      transition: background-color 120ms var(--pcm-ease), color 120ms var(--pcm-ease);
    }
    .pcm-pill:hover {
      background: var(--pcm-surface-hover);
      color: var(--pcm-fg);
    }
    .pcm-pill.on {
      background: var(--pcm-surface-active);
      color: var(--pcm-fg);
      font-weight: 600;
    }
    .pcm-pill .dot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      corner-shape: round;
      flex: 0 0 auto;
    }
    .pcm-pill .cnt {
      font-size: 11px;
      color: var(--pcm-fg-muted);
      font-variant-numeric: tabular-nums;
    }
    .pcm-pill.on .cnt {
      color: var(--pcm-fg-2);
    }
    .pcm-pill .star-ic {
      color: var(--pcm-star);
      display: inline-flex;
    }

    /* ── main scrollable stage ──────────────────────────────────────────────── */
    .pcm-body {
      display: flex;
      flex: 1 1 auto;
      min-height: 0;
      overflow: hidden;
    }
    .pcm-viewport {
      flex: 1 1 auto;
      min-width: 0;
      min-height: 0;
      overflow: auto;
      overscroll-behavior: contain;
      padding: 4px 8px 10px;
      scrollbar-width: thin;
      scrollbar-color: var(--pcm-scroll) transparent;
    }
    .pcm-viewport::-webkit-scrollbar { width: 6px; height: 6px; }
    .pcm-viewport::-webkit-scrollbar-thumb {
      background: var(--pcm-scroll);
      border-radius: 999px;
    }

    /* ── 2-column Bento model stage (flat borderless tiles, 2x proximity) ──── */
    .pcm-bento {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    .pcm-bento-sec {
      display: flex;
      flex-direction: column;
      gap: 6px;
    }
    .pcm-bento-head {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      gap: 6px;
      padding: 0 6px;
      font-size: 11px;
      font-weight: 600;
      color: var(--pcm-fg-muted);
    }
    .pcm-bento-head .dot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      corner-shape: round;
      flex: 0 0 auto;
    }
    .pcm-bento-head .lb {
      flex: 0 0 auto;
    }
    .pcm-bento-head .cnt {
      margin-left: auto;
      font-variant-numeric: tabular-nums;
      font-weight: 500;
    }
    .pcm-bento-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 6px;
    }
    .pcm-tile {
      position: relative;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 6px;
      width: 100%;
      min-width: 0;
      min-height: 58px;
      padding: 10px 10px 9px 12px;
      border-radius: 8px;
      border: 0;
      background: var(--pcm-surface-sub);
      color: var(--pcm-fg);
      cursor: pointer;
      text-align: left;
      font-family: inherit;
      transition: background-color 120ms var(--pcm-ease), box-shadow 120ms var(--pcm-ease);
    }
    .pcm-tile:hover,
    .pcm-tile.hot {
      background: var(--pcm-surface-hover);
    }
    .pcm-tile.sel {
      background: var(--pcm-surface-active);
      box-shadow: inset 0 0 0 1px var(--pcm-accent-ring);
    }
    .pcm-tile:focus-visible {
      outline: 2px solid var(--pcm-accent);
      outline-offset: -1px;
    }
    .pcm-tile-head {
      display: flex;
      align-items: center;
      gap: 7px;
      min-width: 0;
    }
    .pcm-tile-head .dot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      corner-shape: round;
      flex: 0 0 auto;
    }
    .pcm-tile-head .nm {
      font-size: 12.5px;
      font-weight: 600;
      line-height: 18px;
      color: var(--pcm-fg);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      min-width: 0;
      flex: 1 1 auto;
    }
    .pcm-tile-foot {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      min-width: 0;
      padding-left: 13px;
    }
    .pcm-tile-meta {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      min-width: 0;
      overflow: hidden;
      font-size: 11px;
      line-height: 15px;
      color: var(--pcm-fg-muted);
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }
    .pcm-tile-meta .meta-route {
      color: var(--pcm-fg-2);
      font-weight: 500;
    }
    .pcm-tile-meta .meta-depth {
      display: inline-flex;
      align-items: center;
      gap: 4px;
    }
    .pcm-tile-meta .pcm-bars {
      height: 9px;
      gap: 1.5px;
    }
    .pcm-tile-meta .pcm-bars i {
      width: 2px;
      border-radius: 1px;
      max-height: 9px;
    }
    .pcm-tile-right {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      flex: 0 0 auto;
    }
    .pcm-tile .rate-inline,
    .pcm-card .rate-inline {
      font-size: 11px;
      font-weight: 600;
      color: var(--pcm-fg);
      font-variant-numeric: tabular-nums;
    }
    .pcm-tile .active-check,
    .pcm-card .active-check {
      color: var(--pcm-accent);
      display: inline-flex;
      flex: 0 0 auto;
    }
    .pcm-row-chev {
      display: inline-flex;
      align-items: center;
      color: var(--pcm-fg-muted);
      flex: 0 0 auto;
      opacity: 0;
      transform: translateX(-2px);
      transition: opacity 120ms var(--pcm-ease), transform 140ms var(--pcm-ease);
    }
    .pcm-tile:hover .pcm-row-chev,
    .pcm-tile.hot .pcm-row-chev,
    .pcm-tile.sel .pcm-row-chev {
      opacity: 0.75;
      transform: translateX(1px);
    }

    /* ── skeleton loading state ─────────────────────────────────────────────── */
    .pcm-skeleton {
      display: flex;
      flex-direction: column;
      justify-content: center;
      gap: 8px;
      min-height: 58px;
      padding: 10px 12px;
      border-radius: 8px;
      background: var(--pcm-surface-sub);
    }
    .pcm-skeleton .sk-line {
      display: block;
      border-radius: 4px;
      background: linear-gradient(90deg, var(--pcm-sk) 25%, var(--pcm-sk-hi) 50%, var(--pcm-sk) 75%);
      background-size: 200% 100%;
      animation: pcm-shimmer 1.3s ease-in-out infinite;
    }
    .pcm-skeleton .sk-title { width: 62%; height: 12px; }
    .pcm-skeleton .sk-meta { width: 42%; height: 9px; }
    @keyframes pcm-shimmer {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }

    /* ── matrix view (optional toggle, flat cards) ──────────────────────────── */
    .pcm-matrix {
      display: grid;
      gap: 12px;
      min-width: 0;
      align-items: start;
      padding: 4px 2px;
    }
    .pcm-col {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 0;
    }
    .pcm-colhead {
      display: flex;
      align-items: center;
      gap: 6px;
      font-size: 11px;
      font-weight: 600;
      color: var(--pcm-fg-muted);
      padding: 0 6px 2px;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    .pcm-colhead i {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      corner-shape: round;
      flex: 0 0 auto;
    }
    .pcm-colhead span { overflow: hidden; text-overflow: ellipsis; }
    .pcm-colhead em { margin-left: auto; font-style: normal; font-weight: 500; font-variant-numeric: tabular-nums; }
    .pcm-cell { display: flex; flex-direction: column; gap: 6px; }

    .pcm-card {
      position: relative;
      display: flex;
      flex-direction: column;
      gap: 4px;
      width: 100%;
      min-width: 0;
      padding: 9px 10px;
      border-radius: 8px;
      border: 0;
      background: var(--pcm-surface-sub);
      color: var(--pcm-fg);
      cursor: pointer;
      text-align: left;
      font-family: inherit;
      transition: background-color 120ms var(--pcm-ease), box-shadow 120ms var(--pcm-ease);
    }
    .pcm-card:hover,
    .pcm-card.hot {
      background: var(--pcm-surface-hover);
    }
    .pcm-card.sel {
      background: var(--pcm-surface-active);
      box-shadow: inset 0 0 0 1px var(--pcm-accent-ring);
    }
    .pcm-card:focus-visible {
      outline: 2px solid var(--pcm-accent);
      outline-offset: -1px;
    }
    .pcm-card-top {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
    }
    .pcm-card-top .dot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      corner-shape: round;
      flex: 0 0 auto;
    }
    .pcm-card .nm {
      flex: 1 1 auto;
      min-width: 0;
      font-size: 12.5px;
      font-weight: 600;
      line-height: 18px;
      color: var(--pcm-fg);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .pcm-card .sub {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 6px;
      padding-left: 12px;
      font-size: 11px;
      line-height: 15px;
      color: var(--pcm-fg-muted);
      font-variant-numeric: tabular-nums;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .pcm-pin-btn {
      flex: 0 0 auto;
      width: 26px;
      height: 26px;
      margin: -4px -4px -4px 0;
      border: 0;
      border-radius: 6px;
      background: transparent;
      color: var(--pcm-fg-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      opacity: 0;
      transition: opacity 120ms var(--pcm-ease), color 120ms var(--pcm-ease), background-color 120ms var(--pcm-ease);
    }
    .pcm-card:hover .pcm-pin-btn,
    .pcm-card.hot .pcm-pin-btn,
    .pcm-tile:hover .pcm-pin-btn,
    .pcm-tile.hot .pcm-pin-btn,
    .pcm-pin-btn.pinned {
      opacity: 1;
    }
    .pcm-pin-btn.pinned { color: var(--pcm-star); }
    .pcm-pin-btn:hover { background: var(--pcm-surface-hover); color: var(--pcm-star); }

    /* ── actionable empty state ─────────────────────────────────────────────── */
    .pcm-empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 6px;
      min-height: 220px;
      padding: 24px 16px;
      text-align: center;
    }
    .pcm-empty-ic {
      width: 44px;
      height: 44px;
      border-radius: 999px;
      corner-shape: round;
      display: grid;
      place-items: center;
      background: var(--pcm-surface-sub);
      color: var(--pcm-fg-muted);
      margin-bottom: 4px;
    }
    .pcm-empty-title {
      font-size: 13px;
      font-weight: 600;
      line-height: 20px;
      color: var(--pcm-fg);
    }
    .pcm-empty-desc {
      font-size: 11px;
      line-height: 16px;
      color: var(--pcm-fg-muted);
      max-width: 280px;
    }
    .pcm-empty-cta {
      margin-top: 8px;
      height: 30px;
      padding: 0 12px;
      border: 0;
      border-radius: 7px;
      background: var(--pcm-surface-active);
      color: var(--pcm-fg);
      font-size: 11px;
      font-weight: 600;
      font-family: inherit;
      cursor: pointer;
      transition: background-color 120ms var(--pcm-ease);
    }
    .pcm-empty-cta:hover {
      background: var(--pcm-surface-hover);
    }

    /* ── quiet bottom status bar ────────────────────────────────────────────── */
    .pcm-footer {
      display: flex;
      align-items: center;
      gap: 10px;
      height: 32px;
      padding: 0 12px;
      border-top: 1px solid var(--pcm-hairline);
      font-size: 11px;
      color: var(--pcm-fg-muted);
      flex: 0 0 auto;
    }
    .pcm-inspector {
      display: flex;
      align-items: center;
      gap: 6px;
      min-width: 0;
      flex: 1 1 auto;
      overflow: hidden;
    }
    .pcm-inspector .dot {
      width: 6px;
      height: 6px;
      border-radius: 999px;
      corner-shape: round;
      flex: 0 0 auto;
    }
    .pcm-inspector .name {
      font-weight: 600;
      color: var(--pcm-fg);
      white-space: nowrap;
      flex: 0 0 auto;
    }
    .pcm-inspector .routes {
      color: var(--pcm-fg-muted);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      min-width: 0;
    }
    .pcm-inspector .rate-pill {
      font-size: 11px;
      font-weight: 600;
      color: var(--pcm-fg-2);
      flex: 0 0 auto;
      font-variant-numeric: tabular-nums;
    }
    .pcm-hints {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      flex: 0 0 auto;
    }
    .pcm-count {
      flex: 0 0 auto;
      font-variant-numeric: tabular-nums;
      white-space: nowrap;
    }

    /* ── detail bubble (routes + reasoning efforts, single layer) ───────────── */
    .pcm-menu {
      position: fixed;
      width: 276px;
      padding: 8px;
      border-radius: 14px;
      display: flex;
      flex-direction: column;
      overflow-y: auto;
      overscroll-behavior: contain;
      scrollbar-width: thin;
      scrollbar-color: var(--pcm-scroll) transparent;
      background: var(--pcm-surface);
      backdrop-filter: blur(20px) saturate(135%);
      -webkit-backdrop-filter: blur(20px) saturate(135%);
      color: var(--pcm-fg);
      z-index: 1090;
      box-shadow: var(--pcm-shadow-menu);
      transform-origin: var(--pcm-origin, center bottom);
      animation: pcm-menu-in 150ms var(--pcm-ease) both;
    }
    @keyframes pcm-menu-in {
      from { opacity: 0; transform: translateY(4px) scale(0.98); }
      to { opacity: 1; transform: translateY(0) scale(1); }
    }
    .pcm-menu-head {
      display: flex;
      gap: 8px;
      align-items: center;
      padding: 2px 2px 10px;
      margin-bottom: 6px;
      border-bottom: 1px solid var(--pcm-hairline);
    }
    .pcm-menu-title {
      min-width: 0;
      flex: 1 1 auto;
    }
    .pcm-back {
      flex: 0 0 auto;
      width: 28px;
      height: 28px;
      border: 0;
      border-radius: 6px;
      background: transparent;
      color: var(--pcm-fg-muted);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      padding: 0;
      transition: background-color 120ms var(--pcm-ease), color 120ms var(--pcm-ease);
    }
    .pcm-back svg {
      transform: translateX(-0.5px);
    }
    .pcm-back:hover { background: var(--pcm-surface-hover); color: var(--pcm-fg); }
    .pcm-menu-head .brand-dot {
      width: 24px;
      height: 24px;
      border-radius: 6px;
      display: grid;
      place-items: center;
      flex: 0 0 auto;
    }
    .pcm-menu-head .brand-dot i {
      width: 7px;
      height: 7px;
      border-radius: 999px;
      corner-shape: round;
    }
    .pcm-menu-head .nm {
      font-size: 13px;
      font-weight: 600;
      line-height: 18px;
      color: var(--pcm-fg);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .pcm-menu-head .ds {
      font-size: 11px;
      line-height: 15px;
      color: var(--pcm-fg-muted);
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    .pcm-routes {
      display: flex;
      flex-wrap: wrap;
      gap: 4px;
      padding: 2px 2px 10px;
      margin-bottom: 6px;
      border-bottom: 1px solid var(--pcm-hairline);
      max-height: 132px;
      overflow-y: auto;
      overscroll-behavior: contain;
      scrollbar-width: thin;
      scrollbar-color: var(--pcm-scroll) transparent;
    }
    .pcm-routes-label {
      width: 100%;
      font-size: 11px;
      font-weight: 600;
      color: var(--pcm-fg-muted);
      padding: 0 4px 2px;
    }
    .pcm-route {
      display: inline-flex;
      align-items: center;
      gap: 5px;
      height: 28px;
      padding: 0 9px;
      border-radius: 6px;
      border: 0;
      background: var(--pcm-surface-sub);
      color: var(--pcm-fg-2);
      font-size: 11px;
      font-weight: 500;
      cursor: pointer;
      font-family: inherit;
      transition: background-color 120ms var(--pcm-ease), color 120ms var(--pcm-ease), box-shadow 120ms var(--pcm-ease);
    }
    .pcm-route:hover {
      background: var(--pcm-surface-hover);
      color: var(--pcm-fg);
    }
    .pcm-route.on {
      background: var(--pcm-surface-active);
      box-shadow: inset 0 0 0 1px var(--pcm-accent-ring);
      color: var(--pcm-fg);
      font-weight: 600;
    }
    .pcm-route .rt-rate {
      color: var(--pcm-fg-muted);
      font-variant-numeric: tabular-nums;
      font-weight: 500;
    }
    .pcm-route.on .rt-rate {
      color: var(--pcm-fg-2);
    }

    .pcm-efforts-list { display: flex; flex-direction: column; gap: 2px; }
    .pcm-opt {
      display: flex;
      align-items: center;
      gap: 10px;
      width: 100%;
      min-height: 40px;
      padding: 7px 10px;
      border: 0;
      border-radius: 6px;
      background: transparent;
      cursor: pointer;
      text-align: left;
      font-family: inherit;
      transition: background-color 120ms var(--pcm-ease), box-shadow 120ms var(--pcm-ease);
    }
    .pcm-opt:hover, .pcm-opt.hot { background: var(--pcm-surface-hover); }
    .pcm-opt.on {
      background: var(--pcm-surface-active);
      box-shadow: inset 0 0 0 1px var(--pcm-accent-ring);
    }
    .pcm-opt:focus-visible { outline: 2px solid var(--pcm-accent); outline-offset: -1px; }
    .pcm-opt .lab { flex: 1 1 auto; min-width: 0; }
    .pcm-opt .lab b { display: block; font-size: 12.5px; font-weight: 600; line-height: 17px; color: var(--pcm-fg); }
    .pcm-opt .lab span { display: block; font-size: 11px; line-height: 15px; color: var(--pcm-fg-muted); }
    .pcm-bars { display: flex; align-items: flex-end; gap: 2.5px; height: 14px; flex: 0 0 auto; }
    .pcm-bars i {
      width: 3px;
      border-radius: 1.5px;
      background: var(--pcm-bar);
      display: block;
      transition: background-color 120ms var(--pcm-ease);
    }
    .pcm-bars i.on {
      background: var(--pcm-accent);
    }

    /* ── responsive & touch devices ─────────────────────────────────────────── */
    @media (hover: none), (pointer: coarse) {
      .pcm-pin-btn {
        opacity: 0.65;
        width: 32px;
        height: 32px;
      }
      .pcm-icon-btn,
      .pcm-back,
      .pcm-search-clear {
        width: 34px;
        height: 34px;
      }
    }

    @media (max-width: 600px) {
      .pcm-panel {
        width: calc(100vw - 16px) !important;
        left: 8px !important;
        height: min(404px, calc(100vh - 110px));
        border-radius: 16px;
      }
      .pcm-bento-grid {
        grid-template-columns: 1fr;
      }
      .pcm-menu {
        width: min(276px, calc(100vw - 24px));
      }
      .pcm-hints, .pcm-kbd-esc {
        display: none;
      }
      .pcm-search-wrap input {
        padding-right: 28px;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      .pcm-panel, .pcm-panel.is-closing, .pcm-menu, .pcm-skeleton .sk-line { animation: none !important; }
      .pcm-trigger, .pcm-trigger .caret, .pcm-card, .pcm-tile, .pcm-pill, .pcm-opt, .pcm-route, .pcm-row-chev {
        transition: none !important;
      }
    }
    `;

    // ── src/ui/icons.js
    /**
     * Minimal crisp inline SVG icon primitives (14–16px stroke icons).
     * Takes React's `createElement` (`h`) so this module stays React-import-free.
     */

    function svg(h, size, children, extra = {}) {
      return h(
        "svg",
        {
          width: size,
          height: size,
          viewBox: "0 0 16 16",
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 1.5,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          "aria-hidden": "true",
          ...extra,
        },
        children,
      );
    }

    function renderIcon(h, name, size = 14) {
      switch (name) {
        case "search":
          return svg(h, size, [
            h("circle", { key: "c", cx: 7, cy: 7, r: 4.5 }),
            h("path", { key: "p", d: "M10.5 10.5L14 14" }),
          ]);
        case "x":
          return svg(h, size, h("path", { d: "M4 4l8 8M12 4l-8 8" }));
        case "chevronDown":
          return svg(h, size, h("path", { d: "M4 6l4 4 4-4" }));
        case "chevronRight":
          return svg(h, size, h("path", { d: "M6 4l4 4-4 4" }));
        case "arrowLeft":
          return svg(h, size, h("path", { d: "M10.5 3.5L6 8l4.5 4.5" }));
        case "check":
          return svg(h, size, h("path", { d: "M3.5 8.5l3 3 6-6.5" }));
        case "star":
          return svg(h, size, h("path", { d: "M8 2.2l1.8 3.6 4 .6-2.9 2.8.7 4L8 11.3 4.4 13.2l.7-4-2.9-2.8 4-.6L8 2.2z" }));
        case "starFilled":
          return svg(
            h,
            size,
            h("path", {
              d: "M8 2.2l1.8 3.6 4 .6-2.9 2.8.7 4L8 11.3 4.4 13.2l.7-4-2.9-2.8 4-.6L8 2.2z",
              fill: "currentColor",
            }),
          );
        case "clock":
          return svg(h, size, [
            h("circle", { key: "c", cx: 8, cy: 8, r: 5.5 }),
            h("path", { key: "p", d: "M8 5v3.2l2.2 1.3" }),
          ]);
        case "grid":
          return svg(h, size, [
            h("rect", { key: "a", x: 2.2, y: 2.2, width: 4.6, height: 4.6, rx: 1 }),
            h("rect", { key: "b", x: 9.2, y: 2.2, width: 4.6, height: 4.6, rx: 1 }),
            h("rect", { key: "c", x: 2.2, y: 9.2, width: 4.6, height: 4.6, rx: 1 }),
            h("rect", { key: "d", x: 9.2, y: 9.2, width: 4.6, height: 4.6, rx: 1 }),
          ]);
        case "list":
          return svg(h, size, h("path", { d: "M2.5 4.2h11M2.5 8h11M2.5 11.8h11" }));
        case "sun":
          return svg(h, size, [
            h("circle", { key: "c", cx: 8, cy: 8, r: 2.8 }),
            h("path", { key: "p", d: "M8 1.8v1.4M8 12.8v1.4M1.8 8h1.4M12.8 8h1.4M3.6 3.6l1 1M11.4 11.4l1 1M12.4 3.6l-1 1M4.6 11.4l-1 1" }),
          ]);
        case "moon":
          return svg(h, size, h("path", { d: "M12.8 9.8A5.2 5.2 0 016.2 3.2a5.5 5.5 0 106.6 6.6z" }));
        case "autoTheme":
          return svg(h, size, [
            h("circle", { key: "c", cx: 8, cy: 8, r: 5.5 }),
            h("path", { key: "p", d: "M8 2.5v11a5.5 5.5 0 000-11z", fill: "currentColor", stroke: "none" }),
          ]);
        case "alert":
          return svg(h, size, [
            h("path", { key: "p", d: "M8 2.4L14 13H2L8 2.4z" }),
            h("path", { key: "l", d: "M8 6.4v2.8M8 11.2h.01" }),
          ]);
        default:
          return null;
      }
    }

    function renderEffortBars(h, bars) {
      const out = [];
      for (let i = 1; i <= 4; i += 1) {
        out.push(h("i", { key: i, className: i <= bars ? "on" : "", style: { height: `${4 + i * 2.5}px` } }));
      }
      return h("span", { className: "pcm-bars", "aria-hidden": "true" }, out);
    }

    // ── src/ui/components/TriggerChip.js
    /**
     * Composer trigger chip — shows active model, vendor dot, effort label, and
     * animated chevron.
     */




    function renderTriggerChip(h, props) {
      const { triggerRef, open, onToggle, currentCard, activeRoute, currentEffort, locale, msg } = props;
      const vendor = currentCard ? currentCard.vendor : VENDORS.default;
      const label = currentCard ? currentCard.name : msg.selectModel;
      const effort = currentCard ? effortLabel({ reasoning: activeRoute?.reasoning }, currentEffort, locale) : "";

      return h(
        "button",
        {
          ref: triggerRef,
          type: "button",
          className: "pcm-trigger",
          "data-pcm-trigger": "1",
          onClick: onToggle,
          title: msg.pickerTitle,
          "aria-haspopup": "dialog",
          "aria-expanded": open,
        },
        h("span", { className: "pcm-dot", style: { background: vendor.color } }),
        h("span", { className: "nm" }, label),
        currentCard ? h("span", { className: "effort" }, `· ${effort}`) : null,
        h("span", { className: "caret" }, renderIcon(h, "chevronDown", 12)),
      );
    }

    // ── src/ui/components/ModelCard.js
    /**
     * Model item renderer — clean flat tiles (default 2-column Bento grid)
     * and matrix cards. Avoids nested bordered boxes: vendor identity is carried
     * by a single 6px dot, and capability metadata renders as quiet typography.
     */


    function metaParts(card, activeRoute, msg) {
      const parts = [];
      const depthCount = activeRoute?.reasoning?.efforts?.length || 0;
      if (card.routes.length > 1) parts.push(msg.routeCount(card.routes.length));
      parts.push(depthCount > 0 ? msg.depthCount(depthCount) : msg.fixedDepth);
      return parts.join(" · ");
    }

    function pinButton(h, { pinned, onTogglePin, msg }) {
      return h(
        "span",
        {
          role: "button",
          tabIndex: -1,
          className: `pcm-pin-btn${pinned ? " pinned" : ""}`,
          title: pinned ? msg.unpinModel : msg.pinModel,
          "aria-label": pinned ? msg.unpinModel : msg.pinModel,
          onClick: (e) => {
            e.stopPropagation();
            e.preventDefault();
            onTogglePin();
          },
          onMouseDown: (e) => e.stopPropagation(),
        },
        renderIcon(h, pinned ? "starFilled" : "star", 13),
      );
    }

    function renderModelCard(h, props) {
      const { card, activeRoute, selected, hot, pinned, cardRef, onHover, onOpen, onTogglePin, msg } = props;
      const rate = activeRoute?.rate || "";

      return h(
        "button",
        {
          key: card.key,
          type: "button",
          ref: cardRef,
          className: `pcm-card${selected ? " sel" : ""}${hot ? " hot" : ""}`,
          onMouseEnter: onHover,
          onClick: onOpen,
        },
        h(
          "div",
          { className: "pcm-card-top" },
          h("span", { className: "dot", style: { background: card.vendor.color } }),
          h("span", { className: "nm" }, card.name),
          selected ? h("span", { className: "active-check" }, renderIcon(h, "check", 13)) : null,
          pinButton(h, { pinned, onTogglePin, msg }),
        ),
        h(
          "span",
          { className: "sub" },
          h("span", { className: "meta-txt" }, metaParts(card, activeRoute, msg)),
          rate ? h("span", { className: "rate-inline" }, rate) : null,
        ),
      );
    }

    function renderModelRow(h, props) {
      const { card, activeRoute, selected, hot, pinned, cardRef, onHover, onOpen, onTogglePin, msg } = props;
      const rate = activeRoute?.rate || "";
      const depthCount = activeRoute?.reasoning?.efforts?.length || 0;
      const routeCount = card.routes.length;
      const miniBars = depthCount > 0 ? Math.min(4, Math.max(1, depthCount)) : 0;

      return h(
        "button",
        {
          key: card.key,
          type: "button",
          ref: cardRef,
          className: `pcm-tile${selected ? " sel" : ""}${hot ? " hot" : ""}`,
          onMouseEnter: onHover,
          onClick: onOpen,
        },
        h(
          "div",
          { className: "pcm-tile-head" },
          h("span", { className: "dot", style: { background: card.vendor.color } }),
          h("span", { className: "nm" }, card.name),
          selected ? h("span", { className: "active-check" }, renderIcon(h, "check", 13)) : null,
          pinButton(h, { pinned, onTogglePin, msg }),
        ),
        h(
          "div",
          { className: "pcm-tile-foot" },
          h(
            "span",
            { className: "pcm-tile-meta" },
            routeCount > 1 ? h("span", { className: "meta-route" }, msg.routeCount(routeCount)) : null,
            routeCount > 1 ? h("span", { className: "meta-sep", "aria-hidden": "true" }, "·") : null,
            miniBars > 0
              ? h(
                  "span",
                  { className: "meta-depth", title: msg.depthCount(depthCount) },
                  renderEffortBars(h, miniBars),
                  h("span", null, msg.depthCount(depthCount)),
                )
              : h("span", { className: "meta-fixed" }, msg.fixedDepth),
          ),
          h(
            "span",
            { className: "pcm-tile-right" },
            rate ? h("span", { className: "rate-inline" }, rate) : null,
            h("span", { className: "pcm-row-chev", "aria-hidden": "true" }, renderIcon(h, "chevronRight", 12)),
          ),
        ),
      );
    }

    // ── src/ui/components/DetailBubble.js
    /**
     * Floating detail bubble — route switcher + reasoning effort selector.
     */




    /**
     * Name the service a route reaches, from what the host gave us and nothing
     * else: the channel a gateway routes through, else the provider itself.
     */
    function serviceLabel(route) {
      if (!route) return "";
      return route.channel ? `${route.providerName} · ${route.channel}` : route.providerName;
    }

    function renderDetailBubble(h, props) {
      const {
        card,
        routeIndex,
        rect,
        panelRect,
        dark,
        isAuto,
        current,
        subCursor,
        locale,
        msg,
        onClose,
        onSwitchRoute,
        onSelectEffort,
      } = props;

      if (!card) return null;
      const routes = card.routes;
      const safeIndex = Math.min(Math.max(routeIndex || 0, 0), Math.max(routes.length - 1, 0));
      const route = routes[safeIndex] || routes[0];
      const efforts = effortsOf({ reasoning: route?.reasoning }, locale);

      const vw = typeof window !== "undefined" ? window.innerWidth : 1200;
      const vh = typeof window !== "undefined" ? window.innerHeight : 800;
      const box = bubbleBox({ panelRect, rect, viewportWidth: vw, viewportHeight: vh, menuWidth: 276 });

      return h(
        "div",
        {
          className: `pcm-menu ${dark ? "dark" : "light"}${isAuto ? " is-auto" : ""}`,
          "data-pcm-menu": "1",
          style: {
            left: `${box.left}px`,
            bottom: `${box.bottom}px`,
            maxHeight: `${box.maxHeight}px`,
            "--pcm-origin": box.origin,
          },
          onMouseDown: (e) => e.stopPropagation(),
          role: "menu",
          "aria-label": `${card.name} ${msg.reasoningHeading}`,
        },
        h(
          "div",
          { className: "pcm-menu-head" },
          h(
            "button",
            {
              className: "pcm-back",
              type: "button",
              title: msg.backToList,
              "aria-label": msg.backToList,
              onClick: onClose,
            },
            renderIcon(h, "arrowLeft", 14),
          ),
          h(
            "div",
            { className: "brand-dot", style: { background: `${card.vendor.color}1f` } },
            h("i", { style: { background: card.vendor.color } }),
          ),
          h(
            "div",
            { className: "pcm-menu-title" },
            h("div", { className: "nm" }, card.name),
            h(
              "div",
              { className: "ds" },
              [serviceLabel(route), route?.rate, msg.reasoningHeading].filter(Boolean).join(" · "),
            ),
          ),
        ),
        routes.length > 1
          ? h(
              "div",
              { className: "pcm-routes" },
              h("div", { className: "pcm-routes-label" }, msg.routesHeading),
              routes.map((item, index) =>
                h(
                  "button",
                  {
                    key: `${item.provider}/${item.model}`,
                    type: "button",
                    className: `pcm-route${index === safeIndex ? " on" : ""}`,
                    title: `${item.providerName} · ${item.model}`,
                    onClick: () => onSwitchRoute(index, item),
                  },
                  h("span", null, serviceLabel(item)),
                  item.rate ? h("span", { className: "rt-rate" }, item.rate) : null,
                ),
              ),
            )
          : null,
        h(
          "div",
          { className: "pcm-efforts-list" },
          efforts.length > 0
            ? efforts.map((tier, idx) => {
                const on =
                  Boolean(current) &&
                  route &&
                  current.provider === route.provider &&
                  current.model === route.model &&
                  (current.reasoningEffort === tier.id ||
                    (tier.id === undefined && current.reasoningEffort === undefined));
                return h(
                  "button",
                  {
                    key: `${String(tier.id)}-${tier.label}`,
                    type: "button",
                    role: "menuitemradio",
                    "aria-checked": on,
                    className: `pcm-opt${on ? " on" : ""}${idx === subCursor ? " hot" : ""}`,
                    onClick: () => onSelectEffort(route, tier.id),
                  },
                  h("span", { className: "lab" }, h("b", null, tier.label), h("span", null, tier.sub)),
                  renderEffortBars(h, tier.bars),
                );
              })
            : (() => {
                const on =
                  Boolean(current) && route && current.provider === route.provider && current.model === route.model;
                return h(
                  "button",
                  {
                    type: "button",
                    role: "menuitemradio",
                    "aria-checked": on,
                    className: `pcm-opt${on ? " on" : ""}${subCursor === 0 ? " hot" : ""}`,
                    onClick: () => onSelectEffort(route, undefined),
                  },
                  h("span", { className: "lab" }, h("b", null, msg.fixedDepth), h("span", null, serviceLabel(route))),
                  on ? renderIcon(h, "check", 14) : null,
                );
              })(),
        ),
      );
    }

    // ── src/ui/components/PickerPanel.js
    /**
     * Main model picker panel — command search header, horizontal vendor filter
     * dock, flat 2-column Bento model stage (with optional Constellation Matrix
     * view), actionable empty/loading states, and quiet bottom status bar.
     */





    const THEME_ICON_NAME = { auto: "autoTheme", clock: "clock", light: "sun", dark: "moon" };

    function renderPickerPanel(h, props) {
      const {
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
        submenuOpen,
        error,
        warnings,
        loading = false,
        previewCard,
        previewRoute,
        totalRoutes,
        msg,
        ownsCurrent,
        activeRouteOf,
        onQueryChange,
        onTabChange,
        onViewChange,
        onCycleTheme,
        onClose,
        onDismissBubble,
        onHover,
        onOpenCard,
        onTogglePin,
      } = props;

      const themeLabels = {
        auto: msg.themeAuto,
        clock: msg.themeClock,
        light: msg.themeLight,
        dark: msg.themeDark,
      };
      const themeTitle = `${msg.themePrefix}: ${themeLabels[themeMode] || msg.themeAuto}`;

      // ── 1. Seamless command search header
      const topbar = h(
        "div",
        { className: "pcm-topbar" },
        h(
          "div",
          { className: "pcm-search-wrap" },
          h("span", { className: "pcm-search-ic" }, renderIcon(h, "search", 14)),
          h("input", {
            ref: searchRef,
            type: "search",
            value: query,
            placeholder: msg.searchPlaceholder,
            "aria-label": msg.searchPlaceholder,
            onChange: (e) => onQueryChange(e.target.value),
          }),
          query
            ? h(
                "button",
                {
                  type: "button",
                  className: "pcm-search-clear",
                  title: msg.clearSearch,
                  "aria-label": msg.clearSearch,
                  onClick: () => {
                    onQueryChange("");
                    searchRef.current?.focus();
                  },
                },
                renderIcon(h, "x", 12),
              )
            : h("kbd", { className: "pcm-kbd pcm-kbd-esc", "aria-hidden": "true" }, "ESC"),
        ),
        h(
          "div",
          { className: "pcm-actions" },
          h(
            "div",
            { className: "pcm-seg", role: "group", "aria-label": msg.viewList },
            h(
              "button",
              {
                type: "button",
                className: `pcm-seg-btn${viewMode === "list" ? " on" : ""}`,
                title: msg.viewList,
                "aria-label": msg.viewList,
                "aria-pressed": viewMode === "list",
                onClick: () => onViewChange("list"),
              },
              renderIcon(h, "list", 13),
            ),
            h(
              "button",
              {
                type: "button",
                className: `pcm-seg-btn${viewMode === "matrix" ? " on" : ""}`,
                title: msg.viewMatrix,
                "aria-label": msg.viewMatrix,
                "aria-pressed": viewMode === "matrix",
                onClick: () => onViewChange("matrix"),
              },
              renderIcon(h, "grid", 13),
            ),
          ),
          h(
            "button",
            {
              type: "button",
              className: "pcm-icon-btn",
              title: themeTitle,
              "aria-label": themeTitle,
              onClick: onCycleTheme,
            },
            renderIcon(h, THEME_ICON_NAME[themeMode] || "autoTheme", 14),
          ),
          h(
            "button",
            {
              type: "button",
              className: "pcm-icon-btn",
              title: msg.close,
              "aria-label": msg.close,
              onClick: onClose,
            },
            renderIcon(h, "x", 14),
          ),
        ),
      );

      // ── 2. Orbital vendor pill dock (full-width spatial filter strip)
      const orbitalDock = (groups.length > 1 || pinnedCards.length > 0 || recentCards.length > 0)
        ? h(
            "div",
            { className: "pcm-dock", role: "tablist", "aria-label": msg.allProviders },
            h(
              "button",
              {
                type: "button",
                role: "tab",
                "aria-selected": activeTab === "all",
                className: `pcm-pill${activeTab === "all" ? " on" : ""}`,
                onClick: () => onTabChange("all"),
              },
              h("span", null, msg.allProviders),
              h("span", { className: "cnt" }, String(cards.length)),
            ),
            pinnedCards.length > 0
              ? h(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": activeTab === "pinned",
                    className: `pcm-pill${activeTab === "pinned" ? " on" : ""}`,
                    onClick: () => onTabChange("pinned"),
                  },
                  h("span", { className: "star-ic" }, renderIcon(h, "starFilled", 10)),
                  h("span", null, msg.pinnedTab),
                  h("span", { className: "cnt" }, String(pinnedCards.length)),
                )
              : null,
            recentCards.length > 0
              ? h(
                  "button",
                  {
                    type: "button",
                    role: "tab",
                    "aria-selected": activeTab === "recent",
                    className: `pcm-pill${activeTab === "recent" ? " on" : ""}`,
                    onClick: () => onTabChange("recent"),
                  },
                  renderIcon(h, "clock", 10),
                  h("span", null, msg.recentTab),
                  h("span", { className: "cnt" }, String(recentCards.length)),
                )
              : null,
            groups.length > 1 ? h("span", { className: "pcm-dock-sep", "aria-hidden": "true" }) : null,
            groups.map((group) =>
              h(
                "button",
                {
                  key: group.id,
                  type: "button",
                  role: "tab",
                  "aria-selected": activeTab === group.id,
                  className: `pcm-pill${activeTab === group.id ? " on" : ""}`,
                  title: group.name,
                  onClick: () => onTabChange(group.id),
                },
                h("i", { className: "dot", style: { background: group.vendor.color } }),
                h("span", null, group.name),
                h("span", { className: "cnt" }, String(group.cards.length)),
              ),
            ),
          )
        : null;

      // ── 3. Error / warning banners
      const banners =
        error || warnings.length
          ? h(
              "div",
              { className: "pcm-banners" },
              error ? h("div", { className: "pcm-err", role: "alert" }, renderIcon(h, "alert", 13), h("span", null, error)) : null,
              warnings.length
                ? h(
                    "div",
                    { className: "pcm-warn", role: "status" },
                    renderIcon(h, "alert", 13),
                    h(
                      "div",
                      null,
                      warnings.map((w) => h("div", { key: w.id || w.text }, w.text)),
                    ),
                  )
                : null,
            )
          : null;

      // ── 4. Stage content (Compact List or Constellation Matrix)
      const hotCard = cursor >= 0 ? visibleCards[cursor] : null;
      const itemProps = (card) => ({
        card,
        activeRoute: activeRouteOf(card),
        selected: ownsCurrent(card),
        hot: hotCard === card,
        pinned: pinSet.has(card.key),
        cardRef: (node) => {
          if (node) cardRefs.current[card.key] = node;
        },
        onHover: () => onHover(card.key),
        onOpen: () => onOpenCard(card, cardRefs.current[card.key]),
        onTogglePin: () => onTogglePin(card.key),
        msg,
      });

      let stageBody = null;
      if (loading) {
        stageBody = h(
          "div",
          { className: "pcm-bento", role: "status", "aria-label": msg.loadingCatalog },
          h(
            "div",
            { className: "pcm-bento-grid" },
            [0, 1, 2, 3, 4, 5].map((i) =>
              h(
                "div",
                { key: i, className: "pcm-skeleton", "aria-hidden": "true" },
                h("span", { className: "sk-line sk-title" }),
                h("span", { className: "sk-line sk-meta" }),
              ),
            ),
          ),
        );
      } else if (visibleCards.length === 0) {
        const isPinnedEmpty = activeTab === "pinned" && !query;
        const isSearchEmpty = Boolean(query.trim()) && cards.length > 0;
        const emptyIcon = isPinnedEmpty ? "star" : isSearchEmpty ? "search" : "alert";
        const emptyTitle = isPinnedEmpty
          ? msg.noPinnedTitle || msg.pinnedTab
          : isSearchEmpty
            ? msg.emptySearchTitle || msg.emptySearch
            : msg.emptyCatalogTitle || msg.emptyCatalog;
        const emptyDesc = isPinnedEmpty
          ? msg.noPinned
          : cards.length === 0
            ? msg.emptyCatalog
            : msg.emptySearch;
        const cta = isSearchEmpty
          ? h(
              "button",
              {
                type: "button",
                className: "pcm-empty-cta",
                onClick: () => {
                  onQueryChange("");
                  searchRef.current?.focus();
                },
              },
              msg.clearSearch,
            )
          : isPinnedEmpty
            ? h(
                "button",
                {
                  type: "button",
                  className: "pcm-empty-cta",
                  onClick: () => onTabChange("all"),
                },
                msg.browseAll || msg.allProviders,
              )
            : null;
        stageBody = h(
          "div",
          { className: "pcm-empty" },
          h("div", { className: "pcm-empty-ic" }, renderIcon(h, emptyIcon, 20)),
          h("div", { className: "pcm-empty-title" }, emptyTitle),
          h("div", { className: "pcm-empty-desc" }, emptyDesc),
          cta,
        );
      } else if (effectiveView === "list" || activeTab === "pinned" || activeTab === "recent") {
        const sections = [];
        if (activeTab === "pinned" || activeTab === "recent" || query.trim()) {
          sections.push({
            id: "results",
            label: activeTab === "pinned" ? msg.pinnedTab : activeTab === "recent" ? msg.recentTab : null,
            color: null,
            items: visibleCards,
          });
        } else if (activeTab !== "all") {
          // Single provider selected in sidebar: no redundant section header needed
          sections.push({ id: activeTab, label: null, color: null, items: visibleCards });
        } else {
          if (pinnedCards.length) {
            const matchedPins = pinnedCards.filter((c) => visibleKeys.has(c.key));
            if (matchedPins.length) {
              sections.push({ id: "__pinned", label: msg.pinnedTab, color: "var(--pcm-star)", items: matchedPins });
            }
          }
          for (const group of groups) {
            const mine = group.cards.filter((c) => visibleKeys.has(c.key));
            if (mine.length) {
              sections.push({ id: group.id, label: group.name, color: group.vendor.color, items: mine });
            }
          }
        }
        stageBody = h(
          "div",
          { className: "pcm-bento", onMouseLeave: () => onHover(null) },
          sections.map((sec) =>
            h(
              "div",
              { key: sec.id, className: "pcm-bento-sec" },
              sec.label
                ? h(
                    "div",
                    { className: "pcm-bento-head" },
                    sec.color ? h("i", { className: "dot", style: { background: sec.color } }) : null,
                    h("span", { className: "lb" }, sec.label),
                    h("span", { className: "cnt" }, String(sec.items.length)),
                  )
                : null,
              h(
                "div",
                { className: "pcm-bento-grid" },
                sec.items.map((card) => renderModelRow(h, itemProps(card))),
              ),
            ),
          ),
        );
      } else {
        // Constellation Matrix mode
        const activeGroups = groups
          .filter((g) => activeTab === "all" || activeTab === g.id)
          .map((g) => ({ group: g, mine: g.cards.filter((c) => visibleKeys.has(c.key)) }))
          .filter((entry) => entry.mine.length > 0);

        const cols = Math.max(activeGroups.length, 1);
        stageBody = h(
          "div",
          {
            className: "pcm-matrix",
            onMouseLeave: () => onHover(null),
            style: { gridTemplateColumns: cols === 1 ? "1fr" : `repeat(${cols}, minmax(148px, 1fr))` },
          },
          activeGroups.map(({ group, mine }) =>
            h(
              "div",
              { key: group.id, className: "pcm-col" },
              h(
                "div",
                { className: "pcm-colhead" },
                h("i", { style: { background: group.vendor.color } }),
                h("span", null, group.name),
                h("em", null, String(mine.length)),
              ),
              h(
                "div",
                {
                  className: "pcm-cell",
                  style:
                    cols === 1
                      ? { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(168px, 1fr))", gap: "6px" }
                      : undefined,
                },
                mine.map((card) => renderModelCard(h, itemProps(card))),
              ),
            ),
          ),
        );
      }

      // ── 5. Quiet bottom status bar
      const footer = h(
        "div",
        { className: "pcm-footer" },
        h(
          "div",
          { className: "pcm-inspector" },
          previewCard
            ? [
                h("i", { key: "d", className: "dot", style: { background: previewCard.vendor.color } }),
                h("span", { key: "n", className: "name" }, previewCard.name),
                previewRoute && previewRoute.rate
                  ? h("span", { key: "r", className: "rate-pill" }, previewRoute.rate)
                  : null,
                h(
                  "span",
                  { key: "s", className: "routes" },
                  previewCard.routes.map((rt) => serviceLabel(rt)).join(" / "),
                ),
              ]
            : h("span", { className: "routes" }, msg.emptyCatalog),
        ),
        h(
          "span",
          { className: "pcm-hints", "aria-hidden": "true" },
          h("kbd", { className: "pcm-kbd" }, "↑↓"),
          h("kbd", { className: "pcm-kbd" }, "↵"),
        ),
        h("span", { className: "pcm-count" }, msg.summary(groups.length, cards.length, totalRoutes)),
      );

      return h(
        "div",
        {
          ref: panelNodeRef,
          className: `pcm-panel ${dark ? "dark" : "light"}${themeMode === "auto" ? " is-auto" : ""}${closing ? " is-closing" : ""}`,
          style: panelStyle,
          onMouseDown: (e) => {
            e.stopPropagation();
            if (dismissAction("panel", submenuOpen) === "close-menu") onDismissBubble();
          },
          role: "dialog",
          "aria-label": msg.dialogLabel,
        },
        topbar,
        orbitalDock,
        banners,
        h("div", { className: "pcm-body" }, h("div", { className: "pcm-viewport" }, stageBody)),
        footer,
      );
    }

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