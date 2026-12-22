/**
 * Stylesheet for Model Constellation Picker.
 *
 * Bridges DeepSeek Harness native `--dsw-alias-*` design tokens when following
 * the host theme (`is-auto`), while providing cohesive standalone light/dark
 * palettes for manual overrides and `demo.html`.
 */

export const PCM_CSS = `
/* ── tokens ─────────────────────────────────────────────────────────────── */
.pcm-panel, .pcm-menu {
  --pcm-font: var(--dsw-font-family, var(--dsh-font-sans, ui-sans-serif, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif));
  --pcm-ease: cubic-bezier(0.22, 1, 0.36, 1);
  --pcm-radius-panel: 18px;
  --pcm-radius-card: 10px;
  --pcm-radius-sm: 7px;
  font-family: var(--pcm-font);
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
}
.pcm-panel *, .pcm-menu * { box-sizing: border-box; }

/* Standalone light palette */
.pcm-panel.light, .pcm-menu.light {
  --pcm-surface: #ffffff;
  --pcm-surface-2: #f8fafc;
  --pcm-card-bg: #ffffff;
  --pcm-card-hover: #f4f7fb;
  --pcm-card-active: #eff5ff;
  --pcm-border: rgba(15, 23, 42, 0.09);
  --pcm-border-strong: rgba(15, 23, 42, 0.16);
  --pcm-fg: #0f172a;
  --pcm-fg-2: #475569;
  --pcm-fg-muted: #64748b;
  --pcm-accent: #2563eb;
  --pcm-accent-soft: rgba(37, 99, 235, 0.1);
  --pcm-accent-fg: #1d4ed8;
  --pcm-pill-bg: #f1f5f9;
  --pcm-pill-hover: #e2e8f0;
  --pcm-rate-bg: #f5f3ff;
  --pcm-rate-fg: #7c3aed;
  --pcm-star: #d97706;
  --pcm-bar: #dbe3ee;
  --pcm-shadow: 0 24px 64px -20px rgba(15, 23, 42, 0.28), 0 4px 16px -4px rgba(15, 23, 42, 0.08);
  --pcm-shadow-menu: 0 20px 50px -16px rgba(15, 23, 42, 0.32), 0 2px 10px rgba(15, 23, 42, 0.08);
  --pcm-scroll: rgba(15, 23, 42, 0.18);
  --pcm-err-bg: #fef2f2;
  --pcm-err-fg: #b91c1c;
  --pcm-warn-bg: #fffbeb;
  --pcm-warn-fg: #92400e;
}

/* Standalone dark palette (cohesive obsidian surfaces, high WCAG AA contrast) */
.pcm-panel.dark, .pcm-menu.dark {
  --pcm-surface: #15181e;
  --pcm-surface-2: #1b1f27;
  --pcm-card-bg: #1c2029;
  --pcm-card-hover: #232936;
  --pcm-card-active: rgba(96, 165, 250, 0.14);
  --pcm-border: rgba(255, 255, 255, 0.09);
  --pcm-border-strong: rgba(255, 255, 255, 0.17);
  --pcm-fg: #f1f5f9;
  --pcm-fg-2: #cbd5e1;
  --pcm-fg-muted: #8b96a8;
  --pcm-accent: #60a5fa;
  --pcm-accent-soft: rgba(96, 165, 250, 0.16);
  --pcm-accent-fg: #93c5fd;
  --pcm-pill-bg: rgba(255, 255, 255, 0.06);
  --pcm-pill-hover: rgba(255, 255, 255, 0.11);
  --pcm-rate-bg: rgba(167, 139, 250, 0.16);
  --pcm-rate-fg: #c4b5fd;
  --pcm-star: #fbbf24;
  --pcm-bar: #333c4d;
  --pcm-shadow: 0 28px 72px -18px rgba(0, 0, 0, 0.72), 0 4px 16px rgba(0, 0, 0, 0.36);
  --pcm-shadow-menu: 0 24px 60px -16px rgba(0, 0, 0, 0.78), 0 4px 12px rgba(0, 0, 0, 0.45);
  --pcm-scroll: rgba(255, 255, 255, 0.18);
  --pcm-err-bg: rgba(239, 68, 68, 0.16);
  --pcm-err-fg: #fca5a5;
  --pcm-warn-bg: rgba(245, 158, 11, 0.15);
  --pcm-warn-fg: #fcd34d;
}

/* Auto mode inherits DSH host tokens when present, falling back to above palettes */
.pcm-panel.is-auto, .pcm-menu.is-auto {
  --pcm-surface: var(--dsw-alias-bg-layer-1, #ffffff);
  --pcm-surface-2: var(--dsw-alias-bg-layer-2, #f8fafc);
  --pcm-card-bg: var(--dsw-alias-bg-base, #ffffff);
  --pcm-card-hover: var(--dsw-alias-interactive-bg-hover, #f4f7fb);
  --pcm-border: var(--dsw-alias-border-l1, rgba(15, 23, 42, 0.09));
  --pcm-border-strong: var(--dsw-alias-border-l2, rgba(15, 23, 42, 0.16));
  --pcm-fg: var(--dsw-alias-label-primary, #0f172a);
  --pcm-fg-2: var(--dsw-alias-label-secondary, #475569);
  --pcm-fg-muted: var(--dsw-alias-label-tertiary, #64748b);
  --pcm-accent: var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary, #2563eb));
}
.pcm-panel.dark.is-auto, .pcm-menu.dark.is-auto {
  --pcm-surface: var(--dsw-alias-bg-layer-1, #15181e);
  --pcm-surface-2: var(--dsw-alias-bg-layer-2, #1b1f27);
  --pcm-card-bg: var(--dsw-alias-bg-layer-2, #1c2029);
  --pcm-card-hover: var(--dsw-alias-interactive-bg-hover, #232936);
  --pcm-border: var(--dsw-alias-border-l1, rgba(255, 255, 255, 0.09));
  --pcm-border-strong: var(--dsw-alias-border-l2, rgba(255, 255, 255, 0.17));
  --pcm-fg: var(--dsw-alias-label-primary, #f1f5f9);
  --pcm-fg-2: var(--dsw-alias-label-secondary, #cbd5e1);
  --pcm-fg-muted: var(--dsw-alias-label-tertiary, #8b96a8);
  --pcm-accent: var(--dsw-alias-state-business-primary, var(--dsw-alias-brand-primary, #60a5fa));
}

/* ── trigger chip ───────────────────────────────────────────────────────── */
.pcm-trigger {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 28px;
  padding: 0 10px 0 8px;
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
  transition: background-color 150ms cubic-bezier(0.22, 1, 0.36, 1),
              border-color 150ms cubic-bezier(0.22, 1, 0.36, 1),
              color 150ms cubic-bezier(0.22, 1, 0.36, 1);
}
.pcm-trigger:hover {
  border-color: var(--pcm-hoverbd, rgba(37, 99, 235, 0.45));
  color: var(--pcm-hoverfg, #1d4ed8);
  background: var(--pcm-hoverbg, #f7fbff);
}
.pcm-trigger:focus-visible {
  outline: 2px solid var(--dsw-focus-ring-color, #2563eb);
  outline-offset: 1px;
}
.pcm-trigger .pcm-dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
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
  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}
.pcm-trigger[aria-expanded="true"] .caret {
  transform: rotate(180deg);
}
.pcm-seat {}

/* ── overlay & main panel ───────────────────────────────────────────────── */
.pcm-overlay {
  position: fixed;
  inset: 0;
  z-index: 1080;
  background: rgba(15, 23, 42, 0.14);
  animation: pcm-fade-in 180ms cubic-bezier(0.22, 1, 0.36, 1) both;
}
.pcm-panel {
  position: fixed;
  z-index: 1081;
  width: min(880px, calc(100vw - 28px));
  max-height: min(520px, calc(100vh - 32px));
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border-radius: var(--pcm-radius-panel);
  background: var(--pcm-surface);
  color: var(--pcm-fg);
  border: 1px solid var(--pcm-border);
  box-shadow: var(--pcm-shadow);
  transform-origin: bottom center;
  animation: pcm-pop 200ms var(--pcm-ease) both;
}
.pcm-panel.is-closing {
  animation: pcm-close 160ms var(--pcm-ease) both;
  pointer-events: none;
}
@keyframes pcm-fade-in {
  from { opacity: 0; }
  to { opacity: 1; }
}
@keyframes pcm-pop {
  from { opacity: 0; transform: translateY(10px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes pcm-close {
  from { opacity: 1; transform: translateY(0) scale(1); }
  to { opacity: 0; transform: translateY(8px) scale(0.97); }
}

/* ── top command bar ────────────────────────────────────────────────────── */
.pcm-topbar {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 12px;
  border-bottom: 1px solid var(--pcm-border);
  background: var(--pcm-surface);
  flex: 0 0 auto;
}
.pcm-search-wrap {
  position: relative;
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  align-items: center;
}
.pcm-search-ic {
  position: absolute;
  left: 10px;
  color: var(--pcm-fg-muted);
  display: inline-flex;
  pointer-events: none;
}
.pcm-search-wrap input {
  width: 100%;
  height: 32px;
  padding: 0 28px 0 32px;
  border-radius: 9px;
  border: 1px solid var(--pcm-border);
  background: var(--pcm-surface-2);
  color: var(--pcm-fg);
  font-size: 13px;
  font-family: inherit;
  outline: none;
  transition: border-color 150ms var(--pcm-ease), background-color 150ms var(--pcm-ease), box-shadow 150ms var(--pcm-ease);
}
.pcm-search-wrap input::placeholder {
  color: var(--pcm-fg-muted);
}
.pcm-search-wrap input:focus {
  border-color: var(--pcm-accent);
  background: var(--pcm-surface);
  box-shadow: 0 0 0 3px var(--pcm-accent-soft);
}
.pcm-search-clear {
  position: absolute;
  right: 6px;
  width: 20px;
  height: 20px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--pcm-fg-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transition: background-color 140ms var(--pcm-ease), color 140ms var(--pcm-ease);
}
.pcm-search-clear:hover {
  background: var(--pcm-pill-hover);
  color: var(--pcm-fg);
}

.pcm-actions {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  flex: 0 0 auto;
}
.pcm-seg {
  display: inline-flex;
  align-items: center;
  padding: 2px;
  border-radius: 8px;
  background: var(--pcm-pill-bg);
  border: 1px solid var(--pcm-border);
}
.pcm-seg-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 24px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--pcm-fg-muted);
  cursor: pointer;
  padding: 0;
  transition: background-color 140ms var(--pcm-ease), color 140ms var(--pcm-ease);
}
.pcm-seg-btn:hover {
  color: var(--pcm-fg);
}
.pcm-seg-btn.on {
  background: var(--pcm-surface);
  color: var(--pcm-fg);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.08);
}
.pcm-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--pcm-fg-muted);
  cursor: pointer;
  padding: 0;
  transition: background-color 140ms var(--pcm-ease), color 140ms var(--pcm-ease), border-color 140ms var(--pcm-ease);
}
.pcm-icon-btn:hover {
  background: var(--pcm-pill-bg);
  color: var(--pcm-fg);
}
.pcm-icon-btn:focus-visible,
.pcm-seg-btn:focus-visible {
  outline: 2px solid var(--pcm-accent);
  outline-offset: 1px;
}

/* ── provider filter rail ───────────────────────────────────────────────── */
.pcm-rail {
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 7px 12px;
  border-bottom: 1px solid var(--pcm-border);
  background: var(--pcm-surface-2);
  overflow-x: auto;
  overflow-y: hidden;
  flex: 0 0 auto;
  scrollbar-width: none;
}
.pcm-rail::-webkit-scrollbar { display: none; }
.pcm-tab {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 26px;
  padding: 0 9px;
  border-radius: 7px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--pcm-fg-2);
  font-size: 12px;
  font-weight: 500;
  font-family: inherit;
  white-space: nowrap;
  cursor: pointer;
  flex: 0 0 auto;
  transition: background-color 140ms var(--pcm-ease), color 140ms var(--pcm-ease), border-color 140ms var(--pcm-ease);
}
.pcm-tab:hover {
  background: var(--pcm-pill-bg);
  color: var(--pcm-fg);
}
.pcm-tab.on {
  background: var(--pcm-surface);
  color: var(--pcm-fg);
  border-color: var(--pcm-border-strong);
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
}
.pcm-tab .dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  flex: 0 0 auto;
}
.pcm-tab .cnt {
  font-size: 11px;
  color: var(--pcm-fg-muted);
  font-variant-numeric: tabular-nums;
}
.pcm-tab .star-ic {
  color: var(--pcm-star);
  display: inline-flex;
}
.pcm-rail-sep {
  width: 1px;
  height: 14px;
  background: var(--pcm-border-strong);
  margin: 0 3px;
  flex: 0 0 auto;
}

/* ── banners ────────────────────────────────────────────────────────────── */
.pcm-banners {
  padding: 8px 12px 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 0 0 auto;
}
.pcm-err, .pcm-warn {
  display: flex;
  align-items: flex-start;
  gap: 7px;
  padding: 7px 10px;
  border-radius: 8px;
  font-size: 12px;
  line-height: 1.4;
}
.pcm-err {
  background: var(--pcm-err-bg);
  color: var(--pcm-err-fg);
}
.pcm-warn {
  background: var(--pcm-warn-bg);
  color: var(--pcm-warn-fg);
}

/* ── stage viewport ─────────────────────────────────────────────────────── */
.pcm-viewport {
  flex: 1 1 auto;
  min-height: 140px;
  overflow: auto;
  overscroll-behavior: contain;
  padding: 12px;
  scrollbar-width: thin;
  scrollbar-color: var(--pcm-scroll) transparent;
}
.pcm-viewport::-webkit-scrollbar { width: 8px; height: 8px; }
.pcm-viewport::-webkit-scrollbar-thumb {
  background: var(--pcm-scroll);
  border-radius: 999px;
  border: 2px solid transparent;
  background-clip: padding-box;
}

/* ── matrix view ────────────────────────────────────────────────────────── */
.pcm-matrix {
  display: grid;
  gap: 12px;
  min-width: 0;
  align-items: start;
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
  font-size: 12px;
  font-weight: 600;
  color: var(--pcm-fg-2);
  padding: 0 2px 6px;
  border-bottom: 1px solid var(--pcm-border);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.pcm-colhead i {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  flex: 0 0 auto;
}
.pcm-colhead span {
  overflow: hidden;
  text-overflow: ellipsis;
}
.pcm-colhead em {
  margin-left: auto;
  font-style: normal;
  font-weight: 500;
  font-size: 11px;
  color: var(--pcm-fg-muted);
  font-variant-numeric: tabular-nums;
}
.pcm-cell {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

/* ── model card (matrix mode) ───────────────────────────────────────────── */
.pcm-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 3px;
  width: 100%;
  padding: 8px 10px 8px 11px;
  border-radius: var(--pcm-radius-card);
  border: 1px solid var(--pcm-border);
  background: var(--pcm-card-bg);
  color: var(--pcm-fg);
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  overflow: hidden;
  transition: transform 150ms var(--pcm-ease),
              background-color 150ms var(--pcm-ease),
              border-color 150ms var(--pcm-ease),
              box-shadow 150ms var(--pcm-ease);
}
.pcm-card::before {
  content: "";
  position: absolute;
  left: 0;
  top: 7px;
  bottom: 7px;
  width: 2.5px;
  border-radius: 0 2px 2px 0;
  background: var(--pcm-brand, var(--pcm-accent));
  opacity: 0.35;
  transition: opacity 150ms var(--pcm-ease), top 150ms var(--pcm-ease), bottom 150ms var(--pcm-ease);
}
.pcm-card:hover {
  background: var(--pcm-card-hover);
  border-color: var(--pcm-border-strong);
  transform: translateY(-1px);
}
.pcm-card:hover::before,
.pcm-card.hot::before,
.pcm-card.sel::before {
  opacity: 1;
  top: 4px;
  bottom: 4px;
}
.pcm-card.hot {
  border-color: var(--pcm-accent);
  background: var(--pcm-card-hover);
  box-shadow: 0 0 0 2px var(--pcm-accent-soft);
}
.pcm-card.sel {
  border-color: var(--pcm-accent);
  background: var(--pcm-card-active);
  box-shadow: 0 0 0 2px var(--pcm-accent-soft);
}
.pcm-card:focus-visible {
  outline: 2px solid var(--pcm-accent);
  outline-offset: 1px;
}
.pcm-card-top {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
}
.pcm-card .nm {
  flex: 1 1 auto;
  min-width: 0;
  font-size: 13px;
  font-weight: 600;
  line-height: 1.3;
  letter-spacing: -0.01em;
  color: var(--pcm-fg);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pcm-card .sub {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  line-height: 1.3;
  color: var(--pcm-fg-muted);
  font-variant-numeric: tabular-nums;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pcm-card .rate-inline {
  color: var(--pcm-rate-fg);
  font-weight: 600;
}
.pcm-pin-btn {
  flex: 0 0 auto;
  width: 20px;
  height: 20px;
  border: 0;
  border-radius: 5px;
  background: transparent;
  color: var(--pcm-fg-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  opacity: 0;
  transition: opacity 140ms var(--pcm-ease), color 140ms var(--pcm-ease), background-color 140ms var(--pcm-ease);
}
.pcm-card:hover .pcm-pin-btn,
.pcm-card.hot .pcm-pin-btn,
.pcm-row:hover .pcm-pin-btn,
.pcm-row.hot .pcm-pin-btn,
.pcm-pin-btn.pinned {
  opacity: 1;
}
.pcm-pin-btn.pinned {
  color: var(--pcm-star);
}
.pcm-pin-btn:hover {
  background: var(--pcm-pill-hover);
  color: var(--pcm-star);
}

/* ── list view ──────────────────────────────────────────────────────────── */
.pcm-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.pcm-list-section {
  display: flex;
  flex-direction: column;
  gap: 3px;
}
.pcm-list-head {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 2px 6px 4px;
  font-size: 11px;
  font-weight: 600;
  color: var(--pcm-fg-muted);
}
.pcm-list-head .dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
}
.pcm-list-head .cnt {
  margin-left: auto;
  font-variant-numeric: tabular-nums;
}
.pcm-row {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 7px 10px;
  border-radius: 9px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--pcm-fg);
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  transition: background-color 140ms var(--pcm-ease), border-color 140ms var(--pcm-ease);
}
.pcm-row:hover {
  background: var(--pcm-card-hover);
}
.pcm-row.hot {
  background: var(--pcm-card-hover);
  border-color: var(--pcm-accent);
}
.pcm-row.sel {
  background: var(--pcm-card-active);
  border-color: var(--pcm-accent);
}
.pcm-row .dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
  flex: 0 0 auto;
}
.pcm-row .nm {
  font-size: 13px;
  font-weight: 600;
  color: var(--pcm-fg);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
  flex: 1 1 auto;
}
.pcm-row .meta {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  color: var(--pcm-fg-muted);
  font-variant-numeric: tabular-nums;
  flex: 0 0 auto;
}
.pcm-row .rate-inline {
  padding: 1px 6px;
  border-radius: 5px;
  background: var(--pcm-rate-bg);
  color: var(--pcm-rate-fg);
  font-weight: 600;
}
.pcm-row .active-check {
  color: var(--pcm-accent);
  display: inline-flex;
}

/* ── empty state ────────────────────────────────────────────────────────── */
.pcm-empty {
  padding: 36px 12px;
  font-size: 13px;
  color: var(--pcm-fg-muted);
  text-align: center;
}

/* ── footer / live inspector bar ────────────────────────────────────────── */
.pcm-footer {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  border-top: 1px solid var(--pcm-border);
  background: var(--pcm-surface-2);
  font-size: 11px;
  color: var(--pcm-fg-muted);
  flex: 0 0 auto;
  min-height: 34px;
}
.pcm-inspector {
  display: flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  flex: 1 1 auto;
  overflow: hidden;
}
.pcm-inspector .dot {
  width: 7px;
  height: 7px;
  border-radius: 999px;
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
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--pcm-rate-bg);
  color: var(--pcm-rate-fg);
  font-weight: 600;
  flex: 0 0 auto;
  font-variant-numeric: tabular-nums;
}
.pcm-kbd-hints {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  flex: 0 0 auto;
  white-space: nowrap;
}
.pcm-kbd {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}
.pcm-kbd kbd {
  font-family: inherit;
  font-size: 10px;
  padding: 1px 4px;
  border-radius: 4px;
  border: 1px solid var(--pcm-border-strong);
  background: var(--pcm-surface);
  color: var(--pcm-fg-2);
}
.pcm-count {
  flex: 0 0 auto;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

/* ── detail bubble (routes + reasoning efforts) ─────────────────────────── */
.pcm-menu {
  position: fixed;
  width: 292px;
  padding: 12px;
  border-radius: 16px;
  background: var(--pcm-surface);
  color: var(--pcm-fg);
  z-index: 1090;
  border: 1px solid var(--pcm-border-strong);
  box-shadow: var(--pcm-shadow-menu);
  transform-origin: var(--pcm-origin, center bottom);
  animation: pcm-menu-in 170ms var(--pcm-ease) both;
}
@keyframes pcm-menu-in {
  from { opacity: 0; transform: translateY(5px) scale(0.97); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.pcm-menu-head {
  display: flex;
  gap: 8px;
  align-items: center;
  padding-bottom: 9px;
  margin-bottom: 8px;
  border-bottom: 1px solid var(--pcm-border);
}
.pcm-back {
  flex: 0 0 auto;
  width: 24px;
  height: 24px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--pcm-fg-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transition: background-color 140ms var(--pcm-ease), color 140ms var(--pcm-ease);
}
.pcm-back:hover {
  background: var(--pcm-pill-bg);
  color: var(--pcm-fg);
}
.pcm-menu-head .brand-dot {
  width: 24px;
  height: 24px;
  border-radius: 8px;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
}
.pcm-menu-head .brand-dot i {
  width: 8px;
  height: 8px;
  border-radius: 999px;
}
.pcm-menu-head .nm {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.25;
  color: var(--pcm-fg);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pcm-menu-head .ds {
  font-size: 11px;
  color: var(--pcm-fg-muted);
  margin-top: 2px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pcm-routes {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  padding: 0 0 9px;
  margin-bottom: 6px;
  border-bottom: 1px solid var(--pcm-border);
}
.pcm-routes-label {
  width: 100%;
  font-size: 11px;
  font-weight: 600;
  color: var(--pcm-fg-muted);
  margin-bottom: 2px;
}
.pcm-route {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 4px 9px;
  border-radius: 7px;
  border: 1px solid var(--pcm-border);
  background: var(--pcm-surface-2);
  color: var(--pcm-fg-2);
  font-size: 11px;
  font-weight: 500;
  line-height: 1.3;
  cursor: pointer;
  font-family: inherit;
  transition: background-color 140ms var(--pcm-ease), color 140ms var(--pcm-ease), border-color 140ms var(--pcm-ease);
}
.pcm-route:hover {
  background: var(--pcm-card-hover);
  color: var(--pcm-fg);
  border-color: var(--pcm-border-strong);
}
.pcm-route.on {
  background: var(--pcm-accent-soft);
  border-color: var(--pcm-accent);
  color: var(--pcm-accent-fg);
  font-weight: 600;
}
.pcm-route .rt-rate {
  color: var(--pcm-rate-fg);
  font-variant-numeric: tabular-nums;
}

.pcm-efforts-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.pcm-opt {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 8px 9px;
  border: 1px solid transparent;
  border-radius: 10px;
  background: transparent;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  transition: background-color 140ms var(--pcm-ease), border-color 140ms var(--pcm-ease);
}
.pcm-opt:hover,
.pcm-opt.hot {
  background: var(--pcm-card-hover);
}
.pcm-opt.hot {
  border-color: var(--pcm-border-strong);
}
.pcm-opt.on {
  background: var(--pcm-accent-soft);
  border-color: transparent;
}
.pcm-opt:focus-visible {
  outline: 2px solid var(--pcm-accent);
  outline-offset: 1px;
}
.pcm-opt .lab {
  flex: 1 1 auto;
  min-width: 0;
}
.pcm-opt .lab b {
  display: block;
  font-size: 12px;
  font-weight: 600;
  color: var(--pcm-fg);
}
.pcm-opt.on .lab b {
  color: var(--pcm-accent-fg);
}
.pcm-opt .lab span {
  display: block;
  font-size: 11px;
  color: var(--pcm-fg-muted);
  margin-top: 1px;
}
.pcm-bars {
  display: flex;
  align-items: flex-end;
  gap: 2px;
  height: 14px;
  flex: 0 0 auto;
}
.pcm-bars i {
  width: 3px;
  border-radius: 1.5px;
  background: var(--pcm-bar);
  display: block;
}
.pcm-bars i.on {
  background: var(--pcm-accent);
}

/* ── responsive & reduced motion ────────────────────────────────────────── */
@media (max-width: 600px) {
  .pcm-panel {
    width: calc(100vw - 16px) !important;
    left: 8px !important;
    border-radius: 16px;
  }
  .pcm-kbd-hints {
    display: none;
  }
  .pcm-menu {
    width: min(292px, calc(100vw - 24px));
  }
}

@media (prefers-reduced-motion: reduce) {
  .pcm-overlay,
  .pcm-panel,
  .pcm-panel.is-closing,
  .pcm-menu {
    animation: none !important;
  }
  .pcm-trigger,
  .pcm-trigger .caret,
  .pcm-card,
  .pcm-row,
  .pcm-tab,
  .pcm-opt,
  .pcm-route {
    transition: none !important;
  }
}
`;
