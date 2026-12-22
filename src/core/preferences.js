/**
 * Persistent user preferences — pins, recent models, remembered routes, and UI
 * modes. Pure logic around an injectable Storage-like backend so unit tests run
 * without a browser and sandboxed environments degrade cleanly to in-memory.
 */

export const STORAGE_KEY = "dsh-constellation-picker:prefs:v1";
const MAX_RECENTS = 6;
const MAX_ROUTES = 64;

const VALID_THEME_MODES = new Set(["auto", "clock", "light", "dark"]);
const VALID_VIEW_MODES = new Set(["matrix", "list"]);

function defaultData() {
  return {
    pins: [],
    recents: [],
    routes: {},
    themeMode: "auto",
    viewMode: "matrix",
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
export function routeIdOf(route) {
  return route ? `${route.provider}/${route.model}` : "";
}

/**
 * Create a lightweight preference store backed by `localStorage` (or a mock).
 * @param {{ getItem(k: string): string | null, setItem(k: string, v: string): void } | null} [storage]
 */
export function createPreferencesStore(storage) {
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
export function resolveCardRoute(card, current, rememberedRouteId = "") {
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
