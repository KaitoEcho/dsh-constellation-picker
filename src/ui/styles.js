/**
 * Stylesheet for Model Constellation Picker.
 *
 * Compact translucent frosted-glass floating popover (Raycast / Linear / macOS
 * aesthetic) that harmonizes with DeepSeek Harness light and dark surfaces.
 */

export const PCM_CSS = `
/* ── tokens ─────────────────────────────────────────────────────────────── */
.pcm-panel, .pcm-menu {
  --pcm-font: var(--dsw-font-family, var(--dsh-font-sans, ui-sans-serif, system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif));
  --pcm-ease: cubic-bezier(0.22, 1, 0.36, 1);
  font-family: var(--pcm-font);
  box-sizing: border-box;
  -webkit-font-smoothing: antialiased;
}
.pcm-panel *, .pcm-menu * { box-sizing: border-box; }

/* Light frosted glass palette */
.pcm-panel.light, .pcm-menu.light {
  --pcm-surface: rgba(255, 255, 255, 0.92);
  --pcm-surface-rail: rgba(248, 250, 252, 0.72);
  --pcm-surface-foot: rgba(248, 250, 252, 0.78);
  --pcm-card-bg: rgba(255, 255, 255, 0.78);
  --pcm-hover: rgba(15, 23, 42, 0.048);
  --pcm-active: rgba(37, 99, 235, 0.09);
  --pcm-border: rgba(15, 23, 42, 0.08);
  --pcm-border-strong: rgba(15, 23, 42, 0.14);
  --pcm-rim: rgba(255, 255, 255, 0.85);
  --pcm-fg: #0f172a;
  --pcm-fg-2: #475569;
  --pcm-fg-muted: #64748b;
  --pcm-accent: var(--dsw-alias-state-business-primary, #2563eb);
  --pcm-accent-soft: rgba(37, 99, 235, 0.11);
  --pcm-accent-fg: #1d4ed8;
  --pcm-rate-bg: rgba(124, 58, 237, 0.09);
  --pcm-rate-fg: #7c3aed;
  --pcm-star: #d97706;
  --pcm-bar: rgba(15, 23, 42, 0.12);
  --pcm-shadow: 0 18px 48px -12px rgba(15, 23, 42, 0.22), 0 2px 8px rgba(15, 23, 42, 0.06);
  --pcm-shadow-menu: 0 16px 40px -10px rgba(15, 23, 42, 0.26), 0 2px 6px rgba(15, 23, 42, 0.06);
  --pcm-scroll: rgba(15, 23, 42, 0.14);
  --pcm-err-bg: rgba(239, 68, 68, 0.09);
  --pcm-err-fg: #b91c1c;
  --pcm-warn-bg: rgba(245, 158, 11, 0.1);
  --pcm-warn-fg: #92400e;
}

/* Dark obsidian frosted glass palette */
.pcm-panel.dark, .pcm-menu.dark {
  --pcm-surface: rgba(22, 24, 30, 0.88);
  --pcm-surface-rail: rgba(16, 18, 23, 0.56);
  --pcm-surface-foot: rgba(16, 18, 23, 0.62);
  --pcm-card-bg: rgba(255, 255, 255, 0.032);
  --pcm-hover: rgba(255, 255, 255, 0.06);
  --pcm-active: rgba(122, 170, 255, 0.13);
  --pcm-border: rgba(255, 255, 255, 0.08);
  --pcm-border-strong: rgba(255, 255, 255, 0.14);
  --pcm-rim: rgba(255, 255, 255, 0.09);
  --pcm-fg: #eef2f7;
  --pcm-fg-2: #b8c2d1;
  --pcm-fg-muted: #7b8698;
  --pcm-accent: var(--dsw-alias-state-business-primary, #7aaaff);
  --pcm-accent-soft: rgba(122, 170, 255, 0.15);
  --pcm-accent-fg: #9ec0ff;
  --pcm-rate-bg: rgba(167, 139, 250, 0.14);
  --pcm-rate-fg: #c4b5fd;
  --pcm-star: #fbbf24;
  --pcm-bar: rgba(255, 255, 255, 0.14);
  --pcm-shadow: 0 22px 56px -12px rgba(0, 0, 0, 0.68), 0 0 0 1px rgba(255, 255, 255, 0.04);
  --pcm-shadow-menu: 0 18px 44px -10px rgba(0, 0, 0, 0.74), 0 0 0 1px rgba(255, 255, 255, 0.05);
  --pcm-scroll: rgba(255, 255, 255, 0.14);
  --pcm-err-bg: rgba(239, 68, 68, 0.14);
  --pcm-err-fg: #fca5a5;
  --pcm-warn-bg: rgba(245, 158, 11, 0.13);
  --pcm-warn-fg: #fcd34d;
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
  transition: transform 180ms cubic-bezier(0.22, 1, 0.36, 1);
}
.pcm-trigger[aria-expanded="true"] .caret {
  transform: rotate(180deg);
}
.pcm-seat {}

/* ── overlay & main floating popover ────────────────────────────────────── */
.pcm-overlay {
  position: fixed;
  inset: 0;
  z-index: 1080;
  background: transparent;
}
.pcm-panel {
  position: fixed;
  z-index: 1081;
  width: min(580px, calc(100vw - 24px));
  height: 380px;
  max-height: min(380px, calc(100vh - 96px));
  overflow: hidden;
  display: flex;
  flex-direction: column;
  border-radius: 14px;
  background: var(--pcm-surface);
  backdrop-filter: blur(26px) saturate(155%);
  -webkit-backdrop-filter: blur(26px) saturate(155%);
  color: var(--pcm-fg);
  border: 1px solid var(--pcm-border-strong);
  box-shadow: var(--pcm-shadow), inset 0 1px 0 var(--pcm-rim);
  transform-origin: bottom center;
  animation: pcm-pop 190ms var(--pcm-ease) both;
}
.pcm-panel.is-closing {
  animation: pcm-close 140ms var(--pcm-ease) both;
  pointer-events: none;
}
@keyframes pcm-pop {
  from { opacity: 0; transform: translateY(8px) scale(0.975); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes pcm-close {
  from { opacity: 1; transform: translateY(0) scale(1); }
  to { opacity: 0; transform: translateY(6px) scale(0.98); }
}

/* ── seamless command search header (Raycast / Linear style) ────────────── */
.pcm-topbar {
  display: flex;
  align-items: center;
  gap: 6px;
  height: 42px;
  padding: 0 10px 0 12px;
  border-bottom: 1px solid var(--pcm-border);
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
}
.pcm-search-wrap input {
  width: 100%;
  height: 32px;
  padding: 0 22px 0 0;
  border: 0;
  background: transparent;
  color: var(--pcm-fg);
  font-size: 13px;
  font-family: inherit;
  outline: none;
}
.pcm-search-wrap input::placeholder {
  color: var(--pcm-fg-muted);
}
.pcm-search-clear {
  position: absolute;
  right: 0;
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
  background: var(--pcm-hover);
  color: var(--pcm-fg);
}

.pcm-actions {
  display: inline-flex;
  align-items: center;
  gap: 3px;
  flex: 0 0 auto;
}
.pcm-seg {
  display: inline-flex;
  align-items: center;
  padding: 2px;
  border-radius: 7px;
  background: var(--pcm-hover);
}
.pcm-seg-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 22px;
  border: 0;
  border-radius: 5px;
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
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.14);
}
.pcm-icon-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 26px;
  height: 26px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--pcm-fg-muted);
  cursor: pointer;
  padding: 0;
  transition: background-color 140ms var(--pcm-ease), color 140ms var(--pcm-ease);
}
.pcm-icon-btn:hover {
  background: var(--pcm-hover);
  color: var(--pcm-fg);
}
.pcm-icon-btn:focus-visible,
.pcm-seg-btn:focus-visible {
  outline: 2px solid var(--pcm-accent);
  outline-offset: 1px;
}

/* ── banners ────────────────────────────────────────────────────────────── */
.pcm-banners {
  padding: 6px 10px 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
  flex: 0 0 auto;
}
.pcm-err, .pcm-warn {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 5px 8px;
  border-radius: 7px;
  font-size: 11.5px;
  line-height: 1.35;
}
.pcm-err { background: var(--pcm-err-bg); color: var(--pcm-err-fg); }
.pcm-warn { background: var(--pcm-warn-bg); color: var(--pcm-warn-fg); }

/* ── body split layout (default list mode) ──────────────────────────────── */
.pcm-body {
  display: flex;
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
}
.pcm-sidebar {
  width: 150px;
  flex: 0 0 150px;
  border-right: 1px solid var(--pcm-border);
  background: var(--pcm-surface-rail);
  overflow-y: auto;
  overscroll-behavior: contain;
  padding: 6px;
  display: flex;
  flex-direction: column;
  gap: 1px;
  scrollbar-width: thin;
  scrollbar-color: var(--pcm-scroll) transparent;
}
.pcm-sidebar::-webkit-scrollbar { width: 5px; }
.pcm-sidebar::-webkit-scrollbar-thumb { background: var(--pcm-scroll); border-radius: 999px; }

.pcm-side-item {
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  height: 28px;
  padding: 0 8px;
  border: 0;
  border-radius: 7px;
  background: transparent;
  color: var(--pcm-fg-2);
  font-size: 12px;
  font-weight: 500;
  font-family: inherit;
  cursor: pointer;
  text-align: left;
  transition: background-color 130ms var(--pcm-ease), color 130ms var(--pcm-ease);
}
.pcm-side-item:hover {
  background: var(--pcm-hover);
  color: var(--pcm-fg);
}
.pcm-side-item.on {
  background: var(--pcm-active);
  color: var(--pcm-accent-fg);
  font-weight: 600;
}
.pcm-side-item .dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  corner-shape: round;
  flex: 0 0 auto;
}
.pcm-side-item .star-ic {
  color: var(--pcm-star);
  display: inline-flex;
  flex: 0 0 auto;
}
.pcm-side-item .lb {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pcm-side-item .cnt {
  font-size: 11px;
  color: var(--pcm-fg-muted);
  font-variant-numeric: tabular-nums;
  flex: 0 0 auto;
}
.pcm-side-item.on .cnt {
  color: var(--pcm-accent-fg);
  opacity: 0.85;
}
.pcm-side-sep {
  height: 1px;
  background: var(--pcm-border);
  margin: 4px 6px;
  flex: 0 0 auto;
}

/* ── horizontal provider rail (used in matrix & mobile modes) ───────────── */
.pcm-rail {
  display: flex;
  align-items: center;
  gap: 3px;
  padding: 6px 10px;
  border-bottom: 1px solid var(--pcm-border);
  background: var(--pcm-surface-rail);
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
  height: 24px;
  padding: 0 8px;
  border-radius: 6px;
  border: 0;
  background: transparent;
  color: var(--pcm-fg-2);
  font-size: 11.5px;
  font-weight: 500;
  font-family: inherit;
  white-space: nowrap;
  cursor: pointer;
  flex: 0 0 auto;
  transition: background-color 130ms var(--pcm-ease), color 130ms var(--pcm-ease);
}
.pcm-tab:hover { background: var(--pcm-hover); color: var(--pcm-fg); }
.pcm-tab.on { background: var(--pcm-active); color: var(--pcm-accent-fg); font-weight: 600; }
.pcm-tab .dot { width: 6px; height: 6px; border-radius: 999px; corner-shape: round; flex: 0 0 auto; }
.pcm-tab .cnt { font-size: 10.5px; color: var(--pcm-fg-muted); font-variant-numeric: tabular-nums; }
.pcm-tab .star-ic { color: var(--pcm-star); display: inline-flex; }
.pcm-rail-sep { width: 1px; height: 12px; background: var(--pcm-border-strong); margin: 0 2px; flex: 0 0 auto; }

/* ── main scrollable stage ──────────────────────────────────────────────── */
.pcm-viewport {
  flex: 1 1 auto;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  overscroll-behavior: contain;
  padding: 6px 8px;
  scrollbar-width: thin;
  scrollbar-color: var(--pcm-scroll) transparent;
}
.pcm-viewport::-webkit-scrollbar { width: 6px; height: 6px; }
.pcm-viewport::-webkit-scrollbar-thumb {
  background: var(--pcm-scroll);
  border-radius: 999px;
}

/* ── compact list view (primary default) ────────────────────────────────── */
.pcm-list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.pcm-list-section {
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.pcm-list-head {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 4px 8px 3px;
  font-size: 11px;
  font-weight: 600;
  color: var(--pcm-fg-muted);
}
.pcm-list-head .dot {
  width: 5px;
  height: 5px;
  border-radius: 999px;
  corner-shape: round;
}
.pcm-list-head .cnt {
  margin-left: auto;
  font-variant-numeric: tabular-nums;
  font-weight: 500;
}
.pcm-row {
  display: flex;
  align-items: center;
  gap: 8px;
  width: 100%;
  height: 34px;
  padding: 0 8px;
  border-radius: 8px;
  border: 1px solid transparent;
  background: transparent;
  color: var(--pcm-fg);
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  transition: background-color 120ms var(--pcm-ease), border-color 120ms var(--pcm-ease);
}
.pcm-row:hover,
.pcm-row.hot {
  background: var(--pcm-hover);
}
.pcm-row.hot {
  border-color: var(--pcm-border-strong);
}
.pcm-row.sel {
  background: var(--pcm-active);
}
.pcm-row .dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  corner-shape: round;
  flex: 0 0 auto;
}
.pcm-row .nm {
  font-size: 12.5px;
  font-weight: 550;
  color: var(--pcm-fg);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  min-width: 0;
  flex: 1 1 auto;
}
.pcm-row.sel .nm {
  color: var(--pcm-accent-fg);
  font-weight: 600;
}
.pcm-row .meta {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 11px;
  color: var(--pcm-fg-muted);
  font-variant-numeric: tabular-nums;
  flex: 0 0 auto;
}
.pcm-row .rate-inline {
  padding: 1px 5px;
  border-radius: 4px;
  background: var(--pcm-rate-bg);
  color: var(--pcm-rate-fg);
  font-size: 10.5px;
  font-weight: 600;
}
.pcm-row .active-check {
  color: var(--pcm-accent);
  display: inline-flex;
}

/* ── matrix view (optional toggle) ──────────────────────────────────────── */
.pcm-matrix {
  display: grid;
  gap: 10px;
  min-width: 0;
  align-items: start;
  padding: 4px 2px;
}
.pcm-col {
  display: flex;
  flex-direction: column;
  gap: 5px;
  min-width: 0;
}
.pcm-colhead {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  font-weight: 600;
  color: var(--pcm-fg-muted);
  padding: 0 2px 4px;
  border-bottom: 1px solid var(--pcm-border);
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
.pcm-cell { display: flex; flex-direction: column; gap: 4px; }

.pcm-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 2px;
  width: 100%;
  padding: 7px 8px;
  border-radius: 9px;
  border: 1px solid var(--pcm-border);
  background: var(--pcm-card-bg);
  color: var(--pcm-fg);
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  overflow: hidden;
  transition: background-color 130ms var(--pcm-ease), border-color 130ms var(--pcm-ease);
}
.pcm-card:hover,
.pcm-card.hot {
  background: var(--pcm-hover);
  border-color: var(--pcm-border-strong);
}
.pcm-card.sel {
  background: var(--pcm-active);
  border-color: var(--pcm-accent);
}
.pcm-card:focus-visible,
.pcm-row:focus-visible {
  outline: 2px solid var(--pcm-accent);
  outline-offset: -1px;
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
  font-size: 12px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--pcm-fg);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pcm-card.sel .nm { color: var(--pcm-accent-fg); }
.pcm-card .sub {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 10.5px;
  line-height: 1.3;
  color: var(--pcm-fg-muted);
  font-variant-numeric: tabular-nums;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pcm-card .rate-inline { color: var(--pcm-rate-fg); font-weight: 600; }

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
  transition: opacity 120ms var(--pcm-ease), color 120ms var(--pcm-ease), background-color 120ms var(--pcm-ease);
}
.pcm-card:hover .pcm-pin-btn,
.pcm-card.hot .pcm-pin-btn,
.pcm-row:hover .pcm-pin-btn,
.pcm-row.hot .pcm-pin-btn,
.pcm-pin-btn.pinned {
  opacity: 1;
}
.pcm-pin-btn.pinned { color: var(--pcm-star); }
.pcm-pin-btn:hover { background: var(--pcm-hover); color: var(--pcm-star); }

/* ── empty state ────────────────────────────────────────────────────────── */
.pcm-empty {
  padding: 40px 12px;
  font-size: 12.5px;
  color: var(--pcm-fg-muted);
  text-align: center;
}

/* ── quiet bottom status bar ────────────────────────────────────────────── */
.pcm-footer {
  display: flex;
  align-items: center;
  gap: 10px;
  height: 30px;
  padding: 0 12px;
  border-top: 1px solid var(--pcm-border);
  background: var(--pcm-surface-foot);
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
  color: var(--pcm-fg-2);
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
  font-size: 10.5px;
  font-weight: 600;
  flex: 0 0 auto;
  font-variant-numeric: tabular-nums;
}
.pcm-count {
  flex: 0 0 auto;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
  opacity: 0.85;
}

/* ── detail bubble (routes + reasoning efforts) ─────────────────────────── */
.pcm-menu {
  position: fixed;
  width: 276px;
  padding: 10px;
  border-radius: 13px;
  display: flex;
  flex-direction: column;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--pcm-scroll) transparent;
  background: var(--pcm-surface);
  backdrop-filter: blur(26px) saturate(155%);
  -webkit-backdrop-filter: blur(26px) saturate(155%);
  color: var(--pcm-fg);
  z-index: 1090;
  border: 1px solid var(--pcm-border-strong);
  box-shadow: var(--pcm-shadow-menu), inset 0 1px 0 var(--pcm-rim);
  transform-origin: var(--pcm-origin, center bottom);
  animation: pcm-menu-in 150ms var(--pcm-ease) both;
}
@keyframes pcm-menu-in {
  from { opacity: 0; transform: translateY(4px) scale(0.975); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
.pcm-menu-head {
  display: flex;
  gap: 7px;
  align-items: center;
  padding-bottom: 8px;
  margin-bottom: 7px;
  border-bottom: 1px solid var(--pcm-border);
}
.pcm-back {
  flex: 0 0 auto;
  width: 22px;
  height: 22px;
  border: 0;
  border-radius: 6px;
  background: transparent;
  color: var(--pcm-fg-muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 0;
  transition: background-color 130ms var(--pcm-ease), color 130ms var(--pcm-ease);
}
.pcm-back:hover { background: var(--pcm-hover); color: var(--pcm-fg); }
.pcm-menu-head .brand-dot {
  width: 22px;
  height: 22px;
  border-radius: 7px;
  display: grid;
  place-items: center;
  flex: 0 0 auto;
}
.pcm-menu-head .brand-dot i { width: 7px; height: 7px; border-radius: 999px; corner-shape: round; }
.pcm-menu-head .nm {
  font-size: 12.5px;
  font-weight: 600;
  line-height: 1.25;
  color: var(--pcm-fg);
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.pcm-menu-head .ds {
  font-size: 10.5px;
  color: var(--pcm-fg-muted);
  margin-top: 1px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pcm-routes {
  display: flex;
  flex-wrap: wrap;
  gap: 4px;
  padding: 0 0 8px;
  margin-bottom: 5px;
  border-bottom: 1px solid var(--pcm-border);
  max-height: 132px;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: var(--pcm-scroll) transparent;
}
.pcm-routes-label {
  width: 100%;
  font-size: 10.5px;
  font-weight: 600;
  color: var(--pcm-fg-muted);
  margin-bottom: 2px;
}
.pcm-route {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  padding: 3px 8px;
  border-radius: 6px;
  border: 1px solid var(--pcm-border);
  background: transparent;
  color: var(--pcm-fg-2);
  font-size: 11px;
  font-weight: 500;
  line-height: 1.3;
  cursor: pointer;
  font-family: inherit;
  transition: background-color 120ms var(--pcm-ease), color 120ms var(--pcm-ease), border-color 120ms var(--pcm-ease);
}
.pcm-route:hover { background: var(--pcm-hover); color: var(--pcm-fg); border-color: var(--pcm-border-strong); }
.pcm-route.on {
  background: var(--pcm-accent-soft);
  border-color: var(--pcm-accent);
  color: var(--pcm-accent-fg);
  font-weight: 600;
}
.pcm-route .rt-rate { color: var(--pcm-rate-fg); font-variant-numeric: tabular-nums; }

.pcm-efforts-list { display: flex; flex-direction: column; gap: 2px; }
.pcm-opt {
  display: flex;
  align-items: center;
  gap: 9px;
  width: 100%;
  padding: 7px 8px;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  cursor: pointer;
  text-align: left;
  font-family: inherit;
  transition: background-color 120ms var(--pcm-ease), border-color 120ms var(--pcm-ease);
}
.pcm-opt:hover, .pcm-opt.hot { background: var(--pcm-hover); }
.pcm-opt.hot { border-color: var(--pcm-border-strong); }
.pcm-opt.on { background: var(--pcm-active); border-color: transparent; }
.pcm-opt:focus-visible { outline: 2px solid var(--pcm-accent); outline-offset: -1px; }
.pcm-opt .lab { flex: 1 1 auto; min-width: 0; }
.pcm-opt .lab b { display: block; font-size: 12px; font-weight: 600; color: var(--pcm-fg); }
.pcm-opt.on .lab b { color: var(--pcm-accent-fg); }
.pcm-opt .lab span { display: block; font-size: 10.5px; color: var(--pcm-fg-muted); margin-top: 1px; }
.pcm-bars { display: flex; align-items: flex-end; gap: 2px; height: 13px; flex: 0 0 auto; }
.pcm-bars i { width: 3px; border-radius: 1.5px; background: var(--pcm-bar); display: block; }
.pcm-bars i.on { background: var(--pcm-accent); }

/* ── responsive & reduced motion ────────────────────────────────────────── */
@media (max-width: 600px) {
  .pcm-panel {
    width: calc(100vw - 16px) !important;
    left: 8px !important;
    height: min(380px, calc(100vh - 110px));
    border-radius: 13px;
  }
  .pcm-menu {
    width: min(276px, calc(100vw - 24px));
  }
}

@media (prefers-reduced-motion: reduce) {
  .pcm-panel, .pcm-panel.is-closing, .pcm-menu { animation: none !important; }
  .pcm-trigger, .pcm-trigger .caret, .pcm-card, .pcm-row, .pcm-tab, .pcm-side-item, .pcm-opt, .pcm-route {
    transition: none !important;
  }
}
`;
