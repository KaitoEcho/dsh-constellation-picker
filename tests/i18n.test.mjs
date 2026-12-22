import { test } from "node:test";
import assert from "node:assert/strict";

import { normalizeLocale, resolveLocale, getMessages } from "../src/core/i18n.js";
import { effortsOf, effortLabel } from "../src/core/reasoning.js";

test("i18n: normalizeLocale maps zh/en tags and falls back to zh", () => {
  assert.equal(normalizeLocale("en-US"), "en");
  assert.equal(normalizeLocale("en"), "en");
  assert.equal(normalizeLocale("zh-CN"), "zh");
  assert.equal(normalizeLocale(""), "zh");
});

test("i18n: resolveLocale prefers DSH locale service over html lang and navigator", () => {
  const service = { getSnapshot: () => ({ active: "en-US" }) };
  const doc = { documentElement: { getAttribute: () => "zh-CN" } };
  assert.equal(resolveLocale(service, doc, { language: "zh-CN" }), "en");
  assert.equal(resolveLocale(null, doc, { language: "en-US" }), "zh");
  assert.equal(resolveLocale(null, null, { language: "en-GB" }), "en");
});

test("i18n: English messages and reasoning effort labels work end-to-end", () => {
  const en = getMessages("en");
  assert.equal(en.allProviders, "All");
  assert.equal(en.pinnedTab, "Pinned");
  assert.equal(effortLabel({}, undefined, "en"), "Fixed depth");
  const rows = effortsOf({ reasoning: { efforts: [{ id: "high", name: "High" }] } }, "en");
  assert.equal(rows[0].sub, "Deep reasoning");
});
