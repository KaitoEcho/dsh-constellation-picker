import { test } from "node:test";
import assert from "node:assert/strict";

import {
  STORAGE_KEY,
  createPreferencesStore,
  resolveCardRoute,
  routeIdOf,
} from "../src/core/preferences.js";

function memoryStorage(initial = {}) {
  const map = new Map(Object.entries(initial));
  return {
    getItem: (k) => (map.has(k) ? map.get(k) : null),
    setItem: (k, v) => map.set(k, String(v)),
    dump: () => Object.fromEntries(map),
  };
}

test("preferences: pins toggle, deduplicate, and persist to storage", () => {
  const storage = memoryStorage();
  const store = createPreferencesStore(storage);
  assert.deepEqual(store.getSnapshot().pins, []);

  store.togglePin("deepseekv4");
  assert.equal(store.isPinned("deepseekv4"), true);
  assert.deepEqual(store.getSnapshot().pins, ["deepseekv4"]);

  store.togglePin("gpt5");
  assert.deepEqual(store.getSnapshot().pins, ["gpt5", "deepseekv4"]);

  store.togglePin("deepseekv4");
  assert.equal(store.isPinned("deepseekv4"), false);
  assert.deepEqual(store.getSnapshot().pins, ["gpt5"]);

  // Reloading from the same storage preserves state
  const reloaded = createPreferencesStore(storage);
  assert.deepEqual(reloaded.getSnapshot().pins, ["gpt5"]);
  assert.ok(storage.dump()[STORAGE_KEY]);
});

test("preferences: recents keep MRU order and cap at 6", () => {
  const store = createPreferencesStore(memoryStorage());
  for (let i = 1; i <= 8; i += 1) store.recordRecent(`m${i}`);
  assert.deepEqual(store.getSnapshot().recents, ["m8", "m7", "m6", "m5", "m4", "m3"]);

  store.recordRecent("m5");
  assert.deepEqual(store.getSnapshot().recents, ["m5", "m8", "m7", "m6", "m4", "m3"]);
});

test("preferences: remembered routes and view/theme modes persist and reject invalid modes", () => {
  const storage = memoryStorage();
  const store = createPreferencesStore(storage);
  store.rememberRoute("deepseekv4", { provider: "magpie", model: "workbuddy/deepseek-v4" });
  assert.equal(store.preferredRouteId("deepseekv4"), "magpie/workbuddy/deepseek-v4");

  store.setViewMode("list");
  store.setViewMode("invalid-mode");
  store.setThemeMode("dark");
  store.setThemeMode("bogus");

  assert.equal(store.getSnapshot().viewMode, "list");
  assert.equal(store.getSnapshot().themeMode, "dark");

  const reloaded = createPreferencesStore(storage);
  assert.equal(reloaded.getSnapshot().viewMode, "list");
  assert.equal(reloaded.getSnapshot().themeMode, "dark");
  assert.equal(reloaded.preferredRouteId("deepseekv4"), "magpie/workbuddy/deepseek-v4");
});

test("preferences: corrupt JSON in storage degrades cleanly to defaults", () => {
  const storage = memoryStorage({ [STORAGE_KEY]: "{not-json" });
  const store = createPreferencesStore(storage);
  assert.deepEqual(store.getSnapshot(), {
    pins: [],
    recents: [],
    routes: {},
    themeMode: "auto",
    viewMode: "matrix",
  });
});

test("resolveCardRoute: prefers active host selection, then remembered route, then first route", () => {
  const r1 = { provider: "magpie", model: "deepseek/v4" };
  const r2 = { provider: "magpie", model: "workbuddy/v4" };
  const card = { key: "v4", routes: [r1, r2] };

  assert.equal(resolveCardRoute(card, null, ""), r1);
  assert.equal(resolveCardRoute(card, null, routeIdOf(r2)), r2);
  assert.equal(resolveCardRoute(card, { provider: "magpie", model: "deepseek/v4" }, routeIdOf(r2)), r1);
  assert.equal(resolveCardRoute(card, null, "magpie/missing"), r1);
});
