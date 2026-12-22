import { getMessages } from "./i18n.js";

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
export function effortsOf(choice, locale = "zh") {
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
export function effortLabel(choice, effortId, locale = "zh") {
  const msg = getMessages(locale);
  const efforts = choice?.reasoning?.efforts || [];
  if (!efforts.length) return msg.fixedDepth;
  const id = effortId !== undefined ? effortId : choice.reasoning.defaultEffort;
  if (id === undefined) return msg.defaultDepth;
  const found = efforts.find((effort) => effort.id === id);
  return found ? found.name : String(id);
}
