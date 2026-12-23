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
