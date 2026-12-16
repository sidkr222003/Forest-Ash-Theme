'use strict';

const crypto = require('crypto');

/* ──────────────────────────────────────────────────────────────────────────
 * Forest Ash — Left Sidebar Webviews (Android 16 Material 3 Expressive +
 * VS Code 2026 December Shell Previews)
 *
 * Exports:
 *   buildSidebarPreviewHtml(cards, activeLabel, options)
 *   buildSidebarPaletteHtml(themeLabel, colors, options)
 *   buildSidebarCustomThemesHtml(customs, activeLabel, options)
 *   SIDEBAR_PALETTE_GROUPS
 *   groupSidebarColors(colors)
 * ────────────────────────────────────────────────────────────────────────── */

function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[ch]);
}

const HEX_RE = /^#(?:[\da-f]{3}|[\da-f]{6}|[\da-f]{8})$/i;

function safeHex(value, fallback = null) {
  if (typeof value !== 'string') return fallback;
  const v = value.trim();
  if (!HEX_RE.test(v)) return fallback;
  let h = v.slice(1).toLowerCase();
  if (h.length === 3) h = [...h].map(c => c + c).join('');
  return '#' + h;
}

function rgbOf(hex) {
  const n = safeHex(hex);
  if (!n) return null;
  return [1, 3, 5].map(i => parseInt(n.slice(i, i + 2), 16));
}

function luminance(hex) {
  const rgb = rgbOf(hex);
  if (!rgb) return 0;
  const [r, g, b] = rgb.map(v => {
    v /= 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrastRatio(a, b) {
  const x = luminance(a), y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

function readableOn(hex) {
  return contrastRatio('#ffffff', hex) >= contrastRatio('#111615', hex) ? '#ffffff' : '#111615';
}

function gradeOf(ratio) {
  return ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : 'Low';
}

function makeNonce(options) {
  return (options && options.nonce) || crypto.randomBytes(16).toString('hex');
}

function shortThemeName(label) {
  return String(label || '').replace(/^Forest Ash\s*/i, '') || String(label || 'Default');
}

/* ─────────────────────────── inline icons (SVG) ─────────────────────────── */

const ICON = {
  search: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>`,
  clear: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
  studio: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10c0-1.1-.9-2-2-2h-2.5a1.5 1.5 0 0 1-1.5-1.5c0-.4.1-.7.4-1A2 2 0 0 0 15 4.2 10 10 0 0 0 12 2Z"/><circle cx="7.5" cy="10.5" r="1.2" fill="currentColor"/><circle cx="10.5" cy="7.5" r="1.2" fill="currentColor"/><circle cx="7.5" cy="15" r="1.2" fill="currentColor"/></svg>`,
  sparkle: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"/><path d="M19 17v4M17 19h4"/></svg>`,
  plus: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`,
  check: `<svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"/></svg>`,
  star: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>`,
  starFill: `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.1 8.3 22 9.3 17 14.1 18.2 21 12 17.7 5.8 21 7 14.1 2 9.3 8.9 8.3 12 2"/></svg>`,
  sliders: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"/><circle cx="9" cy="7" r="2" fill="currentColor"/><line x1="4" y1="17" x2="20" y2="17"/><circle cx="15" cy="17" r="2" fill="currentColor"/></svg>`,
  grid: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>`,
  list: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/></svg>`,
  upload: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/></svg>`,
  download: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  copy: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2.5"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>`,
  pencil: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/></svg>`,
  trash: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>`,
  chevron: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>`,
};

/* ───────────── Shared Material 3 Expressive Sidebar CSS ───────────── */

const M3_BASE_CSS = `
:root {
  color-scheme: light dark;
  --md-bg: var(--vscode-sideBar-background, #181c1a);
  --md-fg: var(--vscode-foreground, #dce5df);
  --md-muted: var(--vscode-descriptionForeground, #8b9a92);
  --md-accent: var(--vscode-textLink-foreground, #86b89b);
  --md-primary: var(--vscode-button-background, #2d6f5f);
  --md-on-primary: var(--vscode-button-foreground, #ffffff);
  --md-focus: var(--vscode-focusBorder, #86b89b);
  --md-danger: var(--vscode-errorForeground, #d97b7b);
  --md-surface-low: color-mix(in srgb, var(--md-fg) 4%, var(--md-bg));
  --md-surface: color-mix(in srgb, var(--md-fg) 7%, var(--md-bg));
  --md-surface-high: color-mix(in srgb, var(--md-fg) 11%, var(--md-bg));
  --md-surface-highest: color-mix(in srgb, var(--md-fg) 15%, var(--md-bg));
  --md-primary-tonal: color-mix(in srgb, var(--md-accent) 18%, var(--md-bg));
  --md-outline: color-mix(in srgb, var(--md-fg) 13%, transparent);
  --md-outline-strong: color-mix(in srgb, var(--md-fg) 22%, transparent);
  --md-shadow: 0 8px 22px rgba(0, 0, 0, .24);
  --md-mono: var(--vscode-editor-font-family, ui-monospace, SFMono-Regular, Menlo, Consolas, monospace);
  --md-sans: var(--vscode-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif);
  --r-sm: 10px;
  --r-md: 14px;
  --r-lg: 18px;
  --r-xl: 22px;
  --r-pill: 999px;
  --spring: cubic-bezier(0.2, 0.9, 0.3, 1.04);
}
*, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
html, body { min-height: 100%; }
body {
  font-family: var(--md-sans);
  font-size: 12px;
  line-height: 1.45;
  color: var(--md-fg);
  background: var(--md-bg);
  padding-bottom: 36px;
  -webkit-font-smoothing: antialiased;
}
button, input { font: inherit; color: inherit; }
button { cursor: pointer; border: 0; background: transparent; }
button:focus-visible, input:focus-visible, summary:focus-visible {
  outline: 2px solid var(--md-focus);
  outline-offset: 2px;
}
[hidden] { display: none !important; }

/* ── Sticky Expressive App Bar ── */
.appbar {
  position: sticky;
  top: 0;
  z-index: 30;
  padding: 12px 12px 10px;
  background: color-mix(in srgb, var(--md-bg) 90%, transparent);
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border-bottom: 1px solid var(--md-outline);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.appbar-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.brand-row {
  display: flex;
  align-items: center;
  gap: 9px;
  min-width: 0;
}
.brand-dot {
  width: 28px;
  height: 28px;
  border-radius: 10px;
  flex: none;
  background: conic-gradient(from 210deg, var(--md-accent), var(--md-primary), color-mix(in srgb, var(--md-accent) 45%, var(--md-bg)), var(--md-accent));
  display: grid;
  place-items: center;
  box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .14);
}
.brand-dot::after {
  content: "";
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background: var(--md-bg);
}
.brand-text { min-width: 0; }
.brand-title {
  display: flex;
  align-items: center;
  gap: 6px;
}
.brand-title h1 {
  font-size: 14px;
  font-weight: 700;
  letter-spacing: -0.015em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.count-pill {
  font-size: 10px;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: var(--r-pill);
  background: var(--md-primary-tonal);
  color: var(--md-accent);
  font-variant-numeric: tabular-nums;
  flex: none;
}
.brand-sub {
  font-size: 11px;
  color: var(--md-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  display: flex;
  align-items: center;
  gap: 5px;
  margin-top: 1px;
}
.live-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--md-accent);
  flex: none;
}

/* ── Expressive Action Pills ── */
.quick-dock {
  display: flex;
  gap: 6px;
  flex-wrap: wrap;
}
.m3-pill {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  height: 30px;
  padding: 0 12px;
  border-radius: var(--r-pill);
  font-size: 11px;
  font-weight: 600;
  background: var(--md-surface-high);
  color: var(--md-fg);
  border: 1px solid var(--md-outline);
  transition: transform 180ms var(--spring), background 150ms ease, border-color 150ms ease;
  white-space: nowrap;
}
.m3-pill:hover {
  background: var(--md-surface-highest);
  border-color: var(--md-outline-strong);
  transform: translateY(-1px);
}
.m3-pill:active { transform: scale(0.96); }
.m3-pill.primary {
  background: var(--md-primary);
  color: var(--md-on-primary);
  border-color: transparent;
}
.m3-pill.primary:hover { filter: brightness(1.09); }
.m3-pill.tonal {
  background: var(--md-primary-tonal);
  color: var(--md-accent);
  border-color: color-mix(in srgb, var(--md-accent) 26%, transparent);
}
.m3-pill.icon-only {
  width: 30px;
  padding: 0;
  flex: none;
}
.quick-dock .m3-pill { flex: 1 1 auto; }

/* ── Android 16 Pill Search Bar ── */
.search-box {
  position: relative;
  display: flex;
  align-items: center;
}
.search-ic {
  position: absolute;
  left: 12px;
  color: var(--md-muted);
  display: grid;
  place-items: center;
  pointer-events: none;
}
.search-input {
  width: 100%;
  height: 36px;
  padding: 0 34px 0 35px;
  border-radius: var(--r-pill);
  border: 1px solid var(--md-outline);
  background: var(--md-surface-high);
  color: var(--md-fg);
  font-size: 12px;
  outline: none;
  transition: border-color 160ms ease, background 160ms ease, box-shadow 160ms ease;
}
.search-input::placeholder { color: var(--md-muted); }
.search-input:focus {
  border-color: var(--md-accent);
  background: var(--md-surface-low);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--md-accent) 18%, transparent);
}
.search-clear {
  position: absolute;
  right: 6px;
  width: 24px;
  height: 24px;
  border-radius: var(--r-pill);
  display: grid;
  place-items: center;
  color: var(--md-muted);
  transition: background 140ms ease, color 140ms ease;
}
.search-clear:hover { background: var(--md-surface-highest); color: var(--md-fg); }

/* ── Filter Chips Row ── */
.chip-bar {
  display: flex;
  align-items: center;
  gap: 6px;
  flex-wrap: wrap;
}
.chip {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  height: 28px;
  padding: 0 11px;
  border-radius: var(--r-pill);
  font-size: 11px;
  font-weight: 600;
  color: var(--md-muted);
  background: var(--md-surface-low);
  border: 1px solid var(--md-outline);
  transition: all 180ms var(--spring);
  white-space: nowrap;
}
.chip:hover {
  color: var(--md-fg);
  background: var(--md-surface-high);
}
.chip[aria-pressed="true"] {
  background: var(--md-primary-tonal);
  color: var(--md-accent);
  border-color: color-mix(in srgb, var(--md-accent) 42%, transparent);
}
.chip .chip-n {
  font-size: 10px;
  opacity: .75;
  font-variant-numeric: tabular-nums;
}
.chip-spacer { margin-left: auto; }
.density-btn {
  width: 28px;
  height: 28px;
  border-radius: var(--r-pill);
  display: grid;
  place-items: center;
  color: var(--md-muted);
  background: var(--md-surface-low);
  border: 1px solid var(--md-outline);
  transition: all 160ms ease;
  flex: none;
}
.density-btn:hover { color: var(--md-fg); background: var(--md-surface-high); }

/* ── Content Sections ── */
.content {
  padding: 12px 12px 0;
  display: flex;
  flex-direction: column;
  gap: 14px;
}
.sect-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 2px 4px 6px;
}
.sect-title {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: .04em;
  text-transform: uppercase;
  color: var(--md-muted);
  display: flex;
  align-items: center;
  gap: 6px;
}
.sect-count {
  font-size: 10px;
  font-weight: 600;
  padding: 1px 7px;
  border-radius: var(--r-pill);
  background: var(--md-surface-high);
  color: var(--md-muted);
  letter-spacing: 0;
  text-transform: none;
}

/* ── Theme Card Grid (Showcase 1-col default, Compact 2-col toggle) ── */
.cards {
  display: grid;
  grid-template-columns: 1fr;
  gap: 12px;
}
.cards.compact {
  grid-template-columns: repeat(auto-fill, minmax(126px, 1fr));
  gap: 9px;
}

/* ── Android M3 Expressive Theme Card ── */
.tcard {
  border-radius: var(--r-xl);
  padding: 8px;
  background: var(--md-surface-low);
  border: 1.5px solid var(--md-outline);
  display: flex;
  flex-direction: column;
  gap: 9px;
  cursor: pointer;
  transition: transform 220ms var(--spring), border-color 180ms ease, box-shadow 220ms ease, background 180ms ease;
}
.tcard:hover {
  transform: translateY(-2px);
  border-color: color-mix(in srgb, var(--ac) 65%, transparent);
  background: var(--md-surface);
  box-shadow: var(--md-shadow);
}
.tcard:active { transform: scale(0.985); }
.tcard.active {
  border-color: var(--ac);
  background: color-mix(in srgb, var(--ac) 8%, var(--md-surface-low));
  box-shadow: 0 0 0 1px color-mix(in srgb, var(--ac) 35%, transparent), 0 8px 20px rgba(0, 0, 0, .18);
}
.cards.compact .tcard {
  border-radius: var(--r-lg);
  padding: 6px;
  gap: 7px;
}

/* ── Mini VS Code 2026 December Shell Window ── */
.shell26 {
  border-radius: var(--r-md);
  overflow: hidden;
  border: 1px solid var(--win-border);
  background: var(--win-bg);
  display: flex;
  flex-direction: column;
  box-shadow: 0 3px 10px rgba(0, 0, 0, .18);
}
.cards.compact .shell26 { border-radius: var(--r-sm); }

.s26-title {
  height: 18px;
  padding: 0 6px;
  background: var(--win-side);
  border-bottom: 1px solid var(--win-border);
  display: flex;
  align-items: center;
  gap: 5px;
}
.s26-nav {
  display: flex;
  gap: 3px;
  opacity: .45;
  font-size: 7px;
  color: var(--win-fg);
}
.s26-cmd {
  flex: 1;
  max-width: 112px;
  height: 11px;
  margin: 0 auto;
  border-radius: var(--r-pill);
  background: var(--win-cmd);
  border: 1px solid var(--win-border);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 3px;
  padding: 0 6px;
  font-size: 6.5px;
  color: var(--win-muted);
  overflow: hidden;
  white-space: nowrap;
}
.s26-layout {
  display: flex;
  gap: 2.5px;
  opacity: .55;
}
.s26-layout i {
  width: 6px;
  height: 6px;
  border-radius: 1.5px;
  border: 1px solid var(--win-fg);
}
.s26-layout i:last-child { background: var(--ac); border-color: var(--ac); opacity: .9; }

.s26-body {
  display: grid;
  grid-template-columns: 14px 48px minmax(0, 1fr);
  min-height: 76px;
}
.cards.compact .s26-body {
  grid-template-columns: 10px minmax(0, 1fr);
  min-height: 64px;
}
.cards.compact .s26-side,
.cards.compact .s26-nav,
.cards.compact .s26-layout { display: none; }

.s26-act {
  background: var(--win-side);
  border-right: 1px solid var(--win-border);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 6px 0;
  gap: 5px;
  position: relative;
}
.s26-act i {
  width: 6px;
  height: 6px;
  border-radius: 2px;
  background: var(--win-muted);
  opacity: .55;
}
.s26-act i:first-child {
  background: var(--ac);
  opacity: 1;
  box-shadow: -4px 0 0 0 var(--ac);
}

.s26-side {
  background: var(--win-side);
  border-right: 1px solid var(--win-border);
  padding: 5px 4px;
  display: flex;
  flex-direction: column;
  gap: 3px;
  overflow: hidden;
}
.s26-side-hd {
  font-size: 6px;
  font-weight: 700;
  letter-spacing: .04em;
  text-transform: uppercase;
  color: var(--win-muted);
  padding: 0 3px 2px;
}
.s26-file {
  font-size: 6.8px;
  padding: 1.5px 4px;
  border-radius: 4px;
  color: var(--win-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.s26-file.sel {
  background: color-mix(in srgb, var(--ac) 22%, transparent);
  color: var(--win-fg);
  font-weight: 600;
}

.s26-ed {
  background: var(--win-bg);
  display: flex;
  flex-direction: column;
  min-width: 0;
}
.s26-tabs {
  height: 15px;
  background: var(--win-side);
  border-bottom: 1px solid var(--win-border);
  display: flex;
  align-items: stretch;
  font-size: 6.8px;
}
.s26-tab {
  padding: 0 7px;
  display: flex;
  align-items: center;
  gap: 3px;
  color: var(--win-muted);
  white-space: nowrap;
}
.s26-tab.on {
  background: var(--win-bg);
  color: var(--win-fg);
  font-weight: 600;
  box-shadow: inset 0 1.5px 0 var(--ac);
}
.s26-code {
  padding: 6px 6px;
  font-family: var(--md-mono);
  font-size: 7.8px;
  line-height: 1.55;
  overflow: hidden;
  color: var(--win-fg);
  display: flex;
  flex-direction: column;
  gap: 1px;
}
.cards.compact .s26-code { font-size: 6.9px; padding: 5px 5px; }
.s26-line {
  display: flex;
  align-items: center;
  gap: 6px;
  padding: 0 3px;
  border-radius: 3px;
  white-space: nowrap;
  overflow: hidden;
}
.s26-line > span:last-child { white-space: pre; }
.s26-line.hl { background: var(--win-hl); }
.s26-ln {
  width: 8px;
  text-align: right;
  color: var(--win-muted);
  opacity: .6;
  user-select: none;
  flex: none;
}
.s26-cur {
  display: inline-block;
  width: 1.5px;
  height: 8.5px;
  background: var(--ac);
  vertical-align: middle;
  margin-left: 1px;
}
.tk-kw { color: var(--s-kw); font-weight: 600; }
.tk-fn { color: var(--s-fn); }
.tk-st { color: var(--s-st); }
.tk-cm { color: var(--s-cm); font-style: italic; }
.tk-nm { color: var(--s-nm); }
.tk-ty { color: var(--s-ty); }

.s26-status {
  height: 13px;
  padding: 0 6px;
  background: var(--win-status-bg);
  color: var(--win-status-fg);
  border-top: 1px solid var(--win-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 6.6px;
  font-weight: 600;
}
.s26-remote {
  display: inline-flex;
  align-items: center;
  gap: 3px;
}
.s26-remote-dot {
  width: 5px;
  height: 5px;
  border-radius: 50%;
  background: var(--ac);
}

/* ── Card Metadata & Expressive Footer ── */
.tcard-meta {
  padding: 0 4px 2px;
  display: flex;
  flex-direction: column;
  gap: 7px;
}
.tcard-row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 6px;
}
.tcard-name-wrap {
  min-width: 0;
  display: flex;
  align-items: center;
  gap: 6px;
}
.tcard-name {
  font-size: 12.5px;
  font-weight: 700;
  letter-spacing: -0.01em;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.cards.compact .tcard-name { font-size: 11px; }
.cr-badge {
  font-size: 9.5px;
  font-weight: 700;
  padding: 1px 6px;
  border-radius: var(--r-pill);
  background: var(--md-surface-high);
  color: var(--md-muted);
  font-variant-numeric: tabular-nums;
  flex: none;
}
.cards.compact .cr-badge,
.cards.compact .tcard-mood { display: none; }
.tcard-mood {
  font-size: 11px;
  color: var(--md-muted);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.star-btn {
  width: 26px;
  height: 26px;
  border-radius: var(--r-pill);
  display: grid;
  place-items: center;
  color: var(--md-muted);
  flex: none;
  transition: transform 180ms var(--spring), background 140ms ease, color 140ms ease;
}
.star-btn:hover { background: var(--md-surface-high); color: var(--md-fg); transform: scale(1.08); }
.star-btn[aria-pressed="true"] { color: #e5b84b; }

.swatch-bar {
  display: flex;
  height: 7px;
  border-radius: var(--r-pill);
  overflow: hidden;
  gap: 2px;
}
.swatch-bar i {
  flex: 1;
  border-radius: 3px;
  box-shadow: inset 0 0 0 1px rgba(128, 128, 128, .22);
}

.tcard-actions {
  display: flex;
  align-items: center;
  gap: 6px;
}
.apply-pill {
  flex: 1;
  height: 30px;
  border-radius: var(--r-pill);
  font-size: 11px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  background: var(--btn-bg);
  color: var(--btn-fg);
  transition: transform 180ms var(--spring), filter 150ms ease;
}
.apply-pill:hover { filter: brightness(1.08); transform: translateY(-1px); }
.apply-pill:active { transform: scale(0.97); }
.cards.compact .apply-pill { height: 26px; font-size: 10px; }

.active-pill {
  flex: 1;
  height: 30px;
  border-radius: var(--r-pill);
  font-size: 11px;
  font-weight: 700;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 5px;
  background: var(--md-primary-tonal);
  color: var(--md-accent);
  border: 1.5px solid color-mix(in srgb, var(--md-accent) 45%, transparent);
}
.cards.compact .active-pill { height: 26px; font-size: 10px; }

.icon-act {
  width: 30px;
  height: 30px;
  border-radius: var(--r-pill);
  display: grid;
  place-items: center;
  background: var(--md-surface-high);
  color: var(--md-fg);
  border: 1px solid var(--md-outline);
  flex: none;
  transition: transform 180ms var(--spring), background 140ms ease, color 140ms ease;
}
.icon-act:hover { background: var(--md-surface-highest); transform: translateY(-1px); }
.icon-act:active { transform: scale(0.94); }
.icon-act.danger:hover {
  background: color-mix(in srgb, var(--md-danger) 22%, var(--md-surface));
  color: var(--md-danger);
  border-color: color-mix(in srgb, var(--md-danger) 45%, transparent);
}
.cards.compact .icon-act { width: 26px; height: 26px; }

/* ── Empty State Hero Card ── */
.empty-card {
  margin: 14px 12px;
  padding: 26px 18px;
  border-radius: var(--r-xl);
  background: var(--md-surface-low);
  border: 1px dashed var(--md-outline-strong);
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}
.empty-emblem {
  width: 48px;
  height: 48px;
  border-radius: 16px;
  background: var(--md-primary-tonal);
  color: var(--md-accent);
  display: grid;
  place-items: center;
}
.empty-card h2 { font-size: 14px; font-weight: 700; }
.empty-card p { font-size: 11.5px; color: var(--md-muted); max-width: 240px; line-height: 1.5; }
.empty-btns {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
  margin-top: 6px;
}
.empty-btns .m3-pill { width: 100%; height: 34px; }

/* ── Material 3 Floating Snackbar Toast ── */
.snackbar {
  position: fixed;
  left: 12px;
  right: 12px;
  bottom: 12px;
  z-index: 99;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  padding: 9px 14px;
  border-radius: var(--r-pill);
  background: var(--vscode-notifications-background, #222825);
  color: var(--vscode-notifications-foreground, #eef4f0);
  border: 1px solid var(--md-outline-strong);
  box-shadow: 0 10px 28px rgba(0, 0, 0, .4);
  font-size: 11.5px;
  font-weight: 600;
  pointer-events: none;
  opacity: 0;
  transform: translateY(14px) scale(0.96);
  transition: opacity 180ms ease, transform 220ms var(--spring);
}
.snackbar.show {
  opacity: 1;
  transform: translateY(0) scale(1);
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after { transition: none !important; animation: none !important; }
}
`;

const PALETTE_EXTRA_CSS = `
/* ── Segmented Format Control ── */
.seg-pill {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  padding: 3px;
  border-radius: var(--r-pill);
  background: var(--md-surface-high);
  border: 1px solid var(--md-outline);
  gap: 2px;
}
.seg-pill button {
  height: 24px;
  border-radius: var(--r-pill);
  font-size: 10.5px;
  font-weight: 700;
  color: var(--md-muted);
  transition: background 160ms ease, color 160ms ease;
}
.seg-pill button[aria-pressed="true"] {
  background: var(--md-primary-tonal);
  color: var(--md-accent);
}

/* ── Hero Identity Summary Card ── */
.hero-card {
  border-radius: var(--r-xl);
  padding: 12px;
  background: var(--md-surface-low);
  border: 1px solid var(--md-outline);
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.hero-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
}
.hero-top span { font-size: 11px; font-weight: 700; color: var(--md-muted); text-transform: uppercase; letter-spacing: .04em; }
.hero-swatches {
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 6px;
}
.hero-sw {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  padding: 4px 2px;
  border-radius: 12px;
  transition: background 140ms ease, transform 180ms var(--spring);
}
.hero-sw:hover { background: var(--md-surface-high); transform: translateY(-1px); }
.hero-dot {
  width: 100%;
  height: 28px;
  border-radius: 10px;
  box-shadow: inset 0 0 0 1px rgba(128, 128, 128, .28);
}
.hero-lbl {
  font-size: 9.5px;
  color: var(--md-muted);
  font-weight: 600;
}

/* ── Collapsible Material 3 Group Cards ── */
.p-group {
  border-radius: var(--r-lg);
  background: var(--md-surface-low);
  border: 1px solid var(--md-outline);
  overflow: hidden;
}
.p-group > summary {
  list-style: none;
  cursor: pointer;
  padding: 10px 12px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  font-weight: 700;
  user-select: none;
  transition: background 140ms ease;
}
.p-group > summary::-webkit-details-marker { display: none; }
.p-group > summary:hover { background: var(--md-surface); }
.p-group .chev {
  color: var(--md-muted);
  display: grid;
  place-items: center;
  transition: transform 200ms var(--spring);
}
.p-group[open] .chev { transform: rotate(90deg); color: var(--md-accent); }
.p-group .grp-n {
  margin-left: auto;
  font-size: 10px;
  font-weight: 700;
  padding: 1px 7px;
  border-radius: var(--r-pill);
  background: var(--md-surface-high);
  color: var(--md-muted);
}

.tile-grid {
  padding: 2px 10px 12px;
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
  gap: 8px;
}
.ptile {
  border-radius: 13px;
  padding: 6px;
  background: var(--md-surface);
  border: 1px solid var(--md-outline);
  display: flex;
  flex-direction: column;
  gap: 6px;
  text-align: left;
  transition: transform 180ms var(--spring), border-color 140ms ease, background 140ms ease;
}
.ptile:hover {
  transform: translateY(-2px);
  border-color: var(--md-accent);
  background: var(--md-surface-high);
}
.ptile:active { transform: scale(0.97); }
.ptile-sw {
  height: 34px;
  border-radius: 9px;
  position: relative;
  display: flex;
  align-items: flex-end;
  justify-content: flex-end;
  padding: 3px 5px;
  box-shadow: inset 0 0 0 1px rgba(128, 128, 128, .26);
  background: linear-gradient(var(--sw), var(--sw)),
    repeating-conic-gradient(rgba(128, 128, 128, .28) 0 25%, transparent 0 50%) 0 0 / 10px 10px;
}
.ptile-alpha {
  font-size: 8.5px;
  font-weight: 700;
  padding: 0 4px;
  border-radius: 99px;
  background: rgba(0, 0, 0, .42);
  color: #fff;
}
.ptile-val {
  font-family: var(--md-mono);
  font-size: 10px;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
.ptile-name {
  font-size: 9.5px;
  color: var(--md-muted);
  line-height: 1.25;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  word-break: break-word;
}
`;

function renderMiniShell26({
  shortName,
  typeLabel,
  bg,
  sideBg,
  cmdBg,
  border,
  hl,
  fg,
  muted,
  accent,
  statusBg,
  statusFg,
  syntax,
}) {
  const kw = safeHex(syntax?.keyword, accent);
  const fn = safeHex(syntax?.function, accent);
  const st = safeHex(syntax?.string, accent);
  const cm = safeHex(syntax?.comment, muted);
  const nm = safeHex(syntax?.number, accent);
  const ty = safeHex(syntax?.type, fn);

  const vars = [
    `--win-bg:${bg}`,
    `--win-side:${sideBg}`,
    `--win-cmd:${cmdBg}`,
    `--win-border:${border}`,
    `--win-hl:${hl}`,
    `--win-fg:${fg}`,
    `--win-muted:${muted}`,
    `--win-status-bg:${statusBg}`,
    `--win-status-fg:${statusFg}`,
    `--s-kw:${kw}`,
    `--s-fn:${fn}`,
    `--s-st:${st}`,
    `--s-cm:${cm}`,
    `--s-nm:${nm}`,
    `--s-ty:${ty}`,
  ].join(';');

  return `<div class="shell26" style="${vars}">
    <div class="s26-title">
      <span class="s26-nav" aria-hidden="true">← →</span>
      <span class="s26-cmd">⌕ ${esc(shortName)}</span>
      <span class="s26-layout" aria-hidden="true"><i></i><i></i></span>
    </div>
    <div class="s26-body">
      <div class="s26-act" aria-hidden="true"><i></i><i></i><i></i></div>
      <div class="s26-side" aria-hidden="true">
        <div class="s26-side-hd">Files</div>
        <div class="s26-file sel">theme.ts</div>
        <div class="s26-file">shell.css</div>
        <div class="s26-file">tokens.json</div>
      </div>
      <div class="s26-ed">
        <div class="s26-tabs" aria-hidden="true">
          <span class="s26-tab on">theme.ts</span>
          <span class="s26-tab">shell.css</span>
        </div>
        <div class="s26-code" aria-hidden="true">
          <div class="s26-line"><span class="s26-ln">1</span><span><span class="tk-cm">// 2026 shell</span></span></div>
          <div class="s26-line hl"><span class="s26-ln">2</span><span><span class="tk-kw">const</span> <span class="tk-fn">ash</span>: <span class="tk-ty">UI</span> = <span class="tk-st">"calm"</span>;<span class="s26-cur"></span></span></div>
          <div class="s26-line"><span class="s26-ln">3</span><span><span class="tk-kw">return</span> <span class="tk-fn">ratio</span>(<span class="tk-nm">7.2</span>);</span></div>
        </div>
      </div>
    </div>
    <div class="s26-status" aria-hidden="true">
      <span class="s26-remote"><span class="s26-remote-dot"></span>main</span>
      <span>${esc(typeLabel)}</span>
    </div>
  </div>`;
}

function wrapSidebarDoc({ title, css = '', body, script = '', nonce }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'nonce-${nonce}';">
<title>${esc(title)}</title>
<style>${M3_BASE_CSS}${css}</style>
</head>
<body>
${body}
<div id="snackbar" class="snackbar" role="status" aria-live="polite"></div>
<script nonce="${nonce}">
const vscode = acquireVsCodeApi();
let snackTimer;
function showSnack(text) {
  const el = document.getElementById('snackbar');
  if (!el) return;
  el.textContent = text;
  el.classList.add('show');
  clearTimeout(snackTimer);
  snackTimer = setTimeout(() => el.classList.remove('show'), 1800);
}
${script}
</script>
</body>
</html>`;
}

/* ═══════════════════ 1. Theme Preview Sidebar ═══════════════════ */

function buildSidebarPreviewHtml(cards, activeLabel, options = {}) {
  const nonce = makeNonce(options);
  const favorites = new Set(Array.isArray(options.favorites) ? options.favorites : []);

  if (!Array.isArray(cards) || cards.length === 0) {
    return wrapSidebarDoc({
      title: 'Forest Ash Theme Preview',
      nonce,
      body: `<div class="empty-card">
        <div class="empty-emblem">${ICON.studio}</div>
        <h2>Loading Forest Ash Themes…</h2>
        <p>Preparing live VS Code 2026 shell previews for all 21 palettes.</p>
      </div>`,
    });
  }

  const darkCards = cards.filter(c => c.typeLabel === 'Dark');
  const lightCards = cards.filter(c => c.typeLabel === 'Light');
  const favCount = cards.filter(c => favorites.has(c.label)).length;

  const renderCard = c => {
    const isActive = c.label === activeLabel;
    const isFav = favorites.has(c.label);
    const isLight = c.typeLabel === 'Light';
    const bg = safeHex(c.bg, isLight ? '#f6f7f8' : '#111615');
    const fg = safeHex(c.fg, isLight ? '#2b382d' : '#dce5df');
    const accent = safeHex(c.accent, isLight ? '#236b52' : '#86b89b');
    const sideBg = safeHex(c.sideBg, bg);
    const cmdBg = safeHex(c.cmdBg, isLight ? '#ffffff' : bg);
    const border = safeHex(c.border, isLight ? '#d5ddd9' : '#28332f');
    const hl = safeHex(c.lineHl, isLight ? '#e9efed' : '#1b2420');
    const muted = safeHex(c.muted, isLight ? '#647970' : '#73857d');
    const statusBg = safeHex(c.statusBg, sideBg);
    const statusFg = safeHex(c.statusFg, fg);
    const btnBg = safeHex(c.buttonBg, accent);
    const btnFg = readableOn(btnBg);
    const short = shortThemeName(c.label);
    const ratio = contrastRatio(fg, bg);
    const syntax = c.syntax || {};

    const swatchCols = [
      bg,
      sideBg,
      accent,
      safeHex(syntax.keyword, accent),
      safeHex(syntax.string, accent),
      safeHex(syntax.function, fg),
    ].map(col => `<i style="background:${col}"></i>`).join('');

    return `<article class="tcard${isActive ? ' active' : ''}"
      data-card="theme"
      data-label="${esc(c.label)}"
      data-type="${isLight ? 'light' : 'dark'}"
      data-fav="${isFav ? '1' : '0'}"
      data-search="${esc((c.label + ' ' + (c.mood || '')).toLowerCase())}"
      style="--ac:${accent};--btn-bg:${btnBg};--btn-fg:${btnFg};">
      ${renderMiniShell26({
        shortName: short,
        typeLabel: c.typeLabel,
        bg, sideBg, cmdBg, border, hl, fg, muted, accent, statusBg, statusFg, syntax,
      })}
      <div class="tcard-meta">
        <div class="tcard-row">
          <div class="tcard-name-wrap">
            <span class="tcard-name" title="${esc(c.label)}">${esc(short)}</span>
            <span class="cr-badge" title="Text contrast ${ratio.toFixed(1)}:1 (${gradeOf(ratio)})">${ratio.toFixed(1)}:1</span>
          </div>
          <button class="star-btn" data-act="fav" data-label="${esc(c.label)}" aria-pressed="${isFav}" title="${isFav ? 'Remove from favorites' : 'Save to favorites'}" aria-label="Favorite ${esc(short)}">
            ${isFav ? ICON.starFill : ICON.star}
          </button>
        </div>
        ${c.mood ? `<div class="tcard-mood">${esc(c.mood)}</div>` : ''}
        <div class="swatch-bar" aria-hidden="true">${swatchCols}</div>
        <div class="tcard-actions">
          ${isActive
            ? `<div class="active-pill">${ICON.check} Active</div>`
            : `<button class="apply-pill" data-act="apply" data-label="${esc(c.label)}">Apply</button>`
          }
          <button class="icon-act" data-act="studio" data-label="${esc(c.label)}" title="Customize in Theme Studio" aria-label="Edit ${esc(short)} in Theme Studio">${ICON.sliders}</button>
        </div>
      </div>
    </article>`;
  };

  const renderSection = (id, title, list) => !list.length ? '' : `
    <section class="sect" data-section="${id}">
      <div class="sect-head">
        <span class="sect-title">${esc(title)} <span class="sect-count" data-sect-count="${id}">${list.length}</span></span>
      </div>
      <div class="cards" data-grid="${id}">${list.map(renderCard).join('')}</div>
    </section>`;

  const activeShort = activeLabel ? shortThemeName(activeLabel) : 'Select a theme';

  const body = `
<header class="appbar">
  <div class="appbar-top">
    <div class="brand-row">
      <span class="brand-dot" aria-hidden="true"></span>
      <div class="brand-text">
        <div class="brand-title"><h1>Forest Ash</h1><span class="count-pill" id="shown-pill">${cards.length}</span></div>
        <div class="brand-sub"><span class="live-dot" aria-hidden="true"></span><span>${esc(activeShort)}</span></div>
      </div>
    </div>
    <button id="density-btn" class="density-btn" type="button" title="Toggle compact grid / showcase cards" aria-label="Toggle layout density">${ICON.grid}</button>
  </div>
  <div class="quick-dock">
    <button class="m3-pill tonal" data-act="studio" title="Open Theme Studio">${ICON.studio} Studio</button>
    <button class="m3-pill" data-act="random" title="Apply a random theme">${ICON.sparkle} Surprise</button>
    <button class="m3-pill primary" data-act="generate" title="Generate a custom theme">${ICON.plus} Custom</button>
  </div>
  <div class="search-box">
    <span class="search-ic">${ICON.search}</span>
    <input id="q" class="search-input" type="text" placeholder="Search ${cards.length} themes or moods…" aria-label="Search themes">
    <button id="q-clear" class="search-clear" type="button" hidden aria-label="Clear search">${ICON.clear}</button>
  </div>
  <div class="chip-bar" role="group" aria-label="Filter themes">
    <button class="chip" data-filter="all" aria-pressed="true">All <span class="chip-n">${cards.length}</span></button>
    <button class="chip" data-filter="dark" aria-pressed="false">Dark <span class="chip-n">${darkCards.length}</span></button>
    <button class="chip" data-filter="light" aria-pressed="false">Light <span class="chip-n">${lightCards.length}</span></button>
    <button class="chip" data-filter="fav" aria-pressed="false">★ <span class="chip-n" id="fav-count">${favCount}</span></button>
  </div>
</header>
<main class="content">
  ${renderSection('dark', 'Dark Themes', darkCards)}
  ${renderSection('light', 'Light Themes', lightCards)}
  <div id="empty-state" class="empty-card" hidden>
    <div class="empty-emblem">${ICON.search}</div>
    <h2>No matching themes</h2>
    <p>Try a different keyword or clear your active filter chip.</p>
    <div class="empty-btns"><button class="m3-pill tonal" data-act="reset-filters">Clear Filters</button></div>
  </div>
</main>`;

  const script = `
const st = Object.assign({ filter: 'all', q: '', compact: false }, vscode.getState() || {});
const qEl = document.getElementById('q');
const qClear = document.getElementById('q-clear');
const densityBtn = document.getElementById('density-btn');
const emptyEl = document.getElementById('empty-state');
const shownPill = document.getElementById('shown-pill');
const grids = [...document.querySelectorAll('[data-grid]')];
const cards = [...document.querySelectorAll('[data-card="theme"]')];
const iconGrid = ${JSON.stringify(ICON.grid)};
const iconList = ${JSON.stringify(ICON.list)};
const iconStar = ${JSON.stringify(ICON.star)};
const iconStarFill = ${JSON.stringify(ICON.starFill)};

qEl.value = st.q || '';

function save() { vscode.setState(st); }

function render() {
  const term = (st.q || '').trim().toLowerCase();
  qClear.hidden = !term;
  let visibleTotal = 0;

  cards.forEach(card => {
    const matchFilter = st.filter === 'all'
      || (st.filter === 'fav' ? card.dataset.fav === '1' : card.dataset.type === st.filter);
    const matchQuery = !term || (card.dataset.search || '').includes(term);
    const show = matchFilter && matchQuery;
    card.hidden = !show;
    if (show) visibleTotal++;
  });

  document.querySelectorAll('[data-section]').forEach(sec => {
    const id = sec.dataset.section;
    const count = sec.querySelectorAll('[data-card="theme"]:not([hidden])').length;
    sec.hidden = count === 0;
    const badge = sec.querySelector('[data-sect-count="' + id + '"]');
    if (badge) badge.textContent = String(count);
  });

  grids.forEach(g => g.classList.toggle('compact', Boolean(st.compact)));
  densityBtn.innerHTML = st.compact ? iconList : iconGrid;
  densityBtn.title = st.compact ? 'Switch to showcase cards' : 'Switch to compact grid';
  shownPill.textContent = String(visibleTotal);
  emptyEl.hidden = visibleTotal > 0;

  document.querySelectorAll('[data-filter]').forEach(btn => {
    btn.setAttribute('aria-pressed', String(btn.dataset.filter === st.filter));
  });
}

document.addEventListener('click', e => {
  const filterBtn = e.target.closest('[data-filter]');
  if (filterBtn) { st.filter = filterBtn.dataset.filter; save(); render(); return; }

  const actBtn = e.target.closest('[data-act]');
  if (actBtn) {
    const act = actBtn.dataset.act;
    const label = actBtn.dataset.label || '';
    if (act === 'apply' && label) {
      vscode.postMessage({ type: 'applyTheme', label });
      showSnack('Applied ' + label.replace(/^Forest Ash\\s*/i, ''));
      return;
    }
    if (act === 'studio') {
      vscode.postMessage({ type: 'openStudio', label: label || undefined });
      showSnack('Opening Theme Studio…');
      return;
    }
    if (act === 'random') {
      vscode.postMessage({ type: 'randomTheme' });
      showSnack('Picking a surprise theme…');
      return;
    }
    if (act === 'generate') {
      vscode.postMessage({ type: 'generate' });
      return;
    }
    if (act === 'fav' && label) {
      const card = actBtn.closest('[data-card="theme"]');
      const next = card.dataset.fav !== '1';
      card.dataset.fav = next ? '1' : '0';
      actBtn.setAttribute('aria-pressed', String(next));
      actBtn.innerHTML = next ? iconStarFill : iconStar;
      const favTotal = cards.filter(c => c.dataset.fav === '1').length;
      const fc = document.getElementById('fav-count');
      if (fc) fc.textContent = String(favTotal);
      vscode.postMessage({ type: 'favorite', label });
      showSnack(next ? 'Saved to favorites' : 'Removed from favorites');
      render();
      return;
    }
    if (act === 'reset-filters') {
      st.q = ''; st.filter = 'all'; qEl.value = ''; save(); render();
      return;
    }
  }

  const card = e.target.closest('[data-card="theme"]');
  if (card && card.dataset.label) {
    vscode.postMessage({ type: 'applyTheme', label: card.dataset.label });
    showSnack('Applied ' + card.dataset.label.replace(/^Forest Ash\\s*/i, ''));
  }
});

qEl.addEventListener('input', () => { st.q = qEl.value; save(); render(); });
qClear.addEventListener('click', () => { st.q = ''; qEl.value = ''; qEl.focus(); save(); render(); });
densityBtn.addEventListener('click', () => { st.compact = !st.compact; save(); render(); });
render();
`;

  return wrapSidebarDoc({ title: 'Forest Ash Theme Preview', body, script, nonce });
}

/* ═══════════════════ 2. Active Palette Sidebar ═══════════════════ */

const SIDEBAR_PALETTE_GROUPS = [
  { id: 'commandCenter', cat: 'shell',  label: 'Command Center',     prefixes: ['commandCenter'] },
  { id: 'titleBar',      cat: 'shell',  label: 'Title Bar & Window', prefixes: ['titleBar', 'window', 'menubar'] },
  { id: 'activityBar',   cat: 'shell',  label: 'Activity Bar',       prefixes: ['activityBar'] },
  { id: 'sideBar',       cat: 'shell',  label: 'Side Bar',           prefixes: ['sideBar'] },
  { id: 'statusBar',     cat: 'shell',  label: 'Status Bar',         prefixes: ['statusBar'] },
  { id: 'panel',         cat: 'shell',  label: 'Panel',              prefixes: ['panel'] },
  { id: 'chat',          cat: 'chat',   label: 'Chat & AI Agents',   prefixes: ['chat', 'inlineChat'] },
  { id: 'tabs',          cat: 'tabs',   label: 'Tabs & Groups',      prefixes: ['tab', 'editorGroup'] },
  { id: 'editorCore',    cat: 'editor', label: 'Editor Canvas',      prefixes: ['editor.', 'editorCursor', 'editorLineNumber', 'editorWhitespace', 'editorIndentGuide', 'editorRuler', 'editorMultiCursor', 'editorStickyScroll', 'editorUnnecessaryCode', 'editorLink', 'editorCodeLens', 'editorGhostText', 'editorInlayHint'] },
  { id: 'brackets',      cat: 'editor', label: 'Brackets & Guides',  prefixes: ['editorBracket'] },
  { id: 'diagnostics',   cat: 'diag',   label: 'Diagnostics & Hints',prefixes: ['editorError', 'editorWarning', 'editorInfo', 'editorHint', 'editorLightBulb', 'problems', 'errorForeground'] },
  { id: 'widgets',       cat: 'widget', label: 'Widgets & Popups',   prefixes: ['editorWidget', 'editorSuggestWidget', 'editorHoverWidget', 'peekView', 'quickInput', 'pickerGroup', 'menu', 'notifications', 'notification', 'widget'] },
  { id: 'controls',      cat: 'widget', label: 'Buttons & Inputs',   prefixes: ['button', 'input', 'dropdown', 'checkbox', 'radio', 'actionBar', 'toolbar', 'badge', 'progressBar', 'focusBorder', 'selection', 'sash', 'scrollbar', 'textLink', 'textBlockQuote', 'textCodeBlock', 'textPreformat', 'textSeparator', 'foreground', 'disabledForeground', 'descriptionForeground', 'icon', 'contrast', 'keybinding'] },
  { id: 'lists',         cat: 'shell',  label: 'Lists & Trees',      prefixes: ['list', 'tree'] },
  { id: 'terminal',      cat: 'term',   label: 'Terminal Shell',     prefixes: ['terminal'] },
  { id: 'git',           cat: 'git',    label: 'Git, Diff & SCM',    prefixes: ['gitDecoration', 'scm', 'diffEditor', 'multiDiffEditor', 'merge', 'editorGutter', 'editorOverviewRuler', 'minimap'] },
  { id: 'debugTest',     cat: 'diag',   label: 'Debug & Testing',    prefixes: ['debug', 'testing'] },
  { id: 'symbols',       cat: 'editor', label: 'Symbols & Charts',   prefixes: ['symbolIcon', 'charts', 'breadcrumb'] },
  { id: 'notebook',      cat: 'editor', label: 'Notebooks & Misc',   prefixes: ['notebook', 'settings', 'welcomePage', 'walkThrough', 'walkthrough', 'extension', 'ports', 'profileBadge'] },
];

const DEFAULT_OPEN_GROUPS = new Set(['commandCenter', 'sideBar', 'tabs', 'editorCore', 'chat', 'controls']);

function groupSidebarColors(colors) {
  const buckets = new Map();
  const used = new Set();
  const entries = Object.entries(colors || {}).filter(([, v]) => typeof v === 'string' && v.trim());

  // Build flat prefix lookup sorted longest-first for accurate assignment
  const rules = [];
  for (const grp of SIDEBAR_PALETTE_GROUPS) {
    for (const prefix of grp.prefixes) rules.push({ prefix, grp });
  }
  rules.sort((a, b) => b.prefix.length - a.prefix.length);

  for (const [key, value] of entries) {
    const hit = rules.find(r => key.startsWith(r.prefix));
    if (hit) {
      used.add(key);
      if (!buckets.has(hit.grp.id)) buckets.set(hit.grp.id, { grp: hit.grp, items: [] });
      buckets.get(hit.grp.id).items.push({ key, value });
    }
  }

  const other = entries.filter(([k]) => !used.has(k));
  if (other.length) {
    buckets.set('other', {
      grp: { id: 'other', cat: 'widget', label: 'Other Tokens' },
      items: other.map(([key, value]) => ({ key, value })),
    });
  }

  // Return ordered by SIDEBAR_PALETTE_GROUPS
  const ordered = [];
  for (const grp of SIDEBAR_PALETTE_GROUPS) {
    if (buckets.has(grp.id)) ordered.push(buckets.get(grp.id));
  }
  if (buckets.has('other')) ordered.push(buckets.get('other'));
  return ordered;
}

function buildSidebarPaletteHtml(themeLabel, colors, options = {}) {
  const nonce = makeNonce(options);

  if (!colors || Object.keys(colors).length === 0) {
    return wrapSidebarDoc({
      title: 'Forest Ash Active Palette',
      css: PALETTE_EXTRA_CSS,
      nonce,
      body: `<div class="empty-card">
        <div class="empty-emblem">${ICON.studio}</div>
        <h2>${esc(shortThemeName(themeLabel))}</h2>
        <p>No color tokens could be read yet. Switch to any Forest Ash theme to inspect its palette.</p>
      </div>`,
    });
  }

  const bg = safeHex(colors['editor.background'], '#141918');
  const fg = safeHex(colors['editor.foreground'], '#dce5df');
  const sideBg = safeHex(colors['sideBar.background'], bg);
  const accent = safeHex(colors['textLink.foreground'] || colors['editorCursor.foreground'], '#86b89b');
  const btnBg = safeHex(colors['button.background'], accent);
  const textRatio = contrastRatio(fg, bg);

  const heroTokens = [
    ['Canvas', 'editor.background', bg],
    ['Shell', 'sideBar.background', sideBg],
    ['Text', 'editor.foreground', fg],
    ['Accent', 'textLink.foreground', accent],
    ['Button', 'button.background', btnBg],
  ];

  const grouped = groupSidebarColors(colors);
  const totalColors = Object.keys(colors).length;

  const sectionsHtml = grouped.map(({ grp, items }) => {
    const tiles = items.map(({ key, value }) => {
      const cleanHex = safeHex(value) || '';
      const hasAlpha = cleanHex.length === 9;
      const alphaPct = hasAlpha ? Math.round((parseInt(cleanHex.slice(7, 9), 16) / 255) * 100) : 100;
      const pretty = key.replace(/^[^.]+\./, '').replace(/([a-z])([A-Z])/g, '$1 $2').replace(/\./g, ' · ');
      return `<button class="ptile"
        data-act="copy"
        data-key="${esc(key)}"
        data-hex="${esc(cleanHex)}"
        data-raw="${esc(value)}"
        data-search="${esc((key + ' ' + value + ' ' + grp.label).toLowerCase())}"
        title="${esc(key)}: ${esc(value)} (click to copy)">
        <span class="ptile-sw" style="--sw:${esc(cleanHex || value)}">
          ${hasAlpha ? `<span class="ptile-alpha">${alphaPct}%</span>` : ''}
        </span>
        <span class="ptile-val">${esc(value.toUpperCase())}</span>
        <span class="ptile-name">${esc(pretty)}</span>
      </button>`;
    }).join('');

    const isOpen = DEFAULT_OPEN_GROUPS.has(grp.id);
    return `<details class="p-group" data-group="${esc(grp.id)}" data-cat="${esc(grp.cat)}"${isOpen ? ' open' : ''}>
      <summary>
        <span class="chev">${ICON.chevron}</span>
        <span>${esc(grp.label)}</span>
        <span class="grp-n" data-grp-count>${items.length}</span>
      </summary>
      <div class="tile-grid">${tiles}</div>
    </details>`;
  }).join('');

  const body = `
<header class="appbar">
  <div class="appbar-top">
    <div class="brand-row">
      <span class="brand-dot" aria-hidden="true"></span>
      <div class="brand-text">
        <div class="brand-title"><h1>${esc(shortThemeName(themeLabel))}</h1><span class="count-pill" id="shown-pill">${totalColors}</span></div>
        <div class="brand-sub">Click any swatch to copy</div>
      </div>
    </div>
    <button class="m3-pill tonal" data-act="exportCss" title="Export active palette as CSS variables">${ICON.download} CSS</button>
  </div>
  <div class="search-box">
    <span class="search-ic">${ICON.search}</span>
    <input id="q" class="search-input" type="text" placeholder="Filter ${totalColors} tokens or hex…" aria-label="Filter palette colors">
    <button id="q-clear" class="search-clear" type="button" hidden aria-label="Clear search">${ICON.clear}</button>
  </div>
  <div class="seg-pill" role="group" aria-label="Copy color format">
    <button data-fmt="hex" aria-pressed="true">HEX</button>
    <button data-fmt="rgb" aria-pressed="false">RGB</button>
    <button data-fmt="hsl" aria-pressed="false">HSL</button>
  </div>
  <div class="chip-bar" role="group" aria-label="Filter by UI category">
    <button class="chip" data-cat="all" aria-pressed="true">All</button>
    <button class="chip" data-cat="shell" aria-pressed="false">Shell</button>
    <button class="chip" data-cat="editor" aria-pressed="false">Editor</button>
    <button class="chip" data-cat="chat" aria-pressed="false">Chat &amp; AI</button>
    <button class="chip" data-cat="tabs" aria-pressed="false">Tabs</button>
    <button class="chip" data-cat="term" aria-pressed="false">Terminal</button>
    <button class="chip" data-cat="git" aria-pressed="false">Git</button>
    <button class="chip" data-cat="widget" aria-pressed="false">Controls</button>
  </div>
</header>
<main class="content">
  <section class="hero-card" aria-label="Core palette summary">
    <div class="hero-top">
      <span>Core Identity</span>
      <span class="cr-badge">${textRatio.toFixed(1)}:1 · ${gradeOf(textRatio)}</span>
    </div>
    <div class="hero-swatches">
      ${heroTokens.map(([lbl, key, val]) => `
        <button class="hero-sw" data-act="copy" data-hex="${esc(val)}" data-raw="${esc(val)}" title="${esc(key)}: ${esc(val)}">
          <span class="hero-dot" style="background:${esc(val)}"></span>
          <span class="hero-lbl">${esc(lbl)}</span>
        </button>`).join('')}
    </div>
  </section>
  ${sectionsHtml}
  <div id="empty-state" class="empty-card" hidden>
    <div class="empty-emblem">${ICON.search}</div>
    <h2>No matching tokens</h2>
    <p>Try searching by area (e.g. commandCenter, chat, tab, terminal) or hex value.</p>
    <div class="empty-btns"><button class="m3-pill tonal" data-act="reset">Clear Filters</button></div>
  </div>
</main>`;

  const script = `
const st = Object.assign({ fmt: 'hex', cat: 'all', q: '' }, vscode.getState() || {});
const qEl = document.getElementById('q');
const qClear = document.getElementById('q-clear');
const shownPill = document.getElementById('shown-pill');
const emptyEl = document.getElementById('empty-state');
const tiles = [...document.querySelectorAll('.ptile')];
const groups = [...document.querySelectorAll('.p-group')];
qEl.value = st.q || '';

function save() { vscode.setState(st); }
function parseHex(hex) {
  if (!hex || hex.length < 7) return null;
  const r = parseInt(hex.slice(1,3), 16), g = parseInt(hex.slice(3,5), 16), b = parseInt(hex.slice(5,7), 16);
  const a = hex.length === 9 ? +(parseInt(hex.slice(7,9), 16) / 255).toFixed(2) : 1;
  return { r, g, b, a };
}
function toHsl({ r, g, b }) {
  r /= 255; g /= 255; b /= 255;
  const mx = Math.max(r, g, b), mn = Math.min(r, g, b), d = mx - mn, l = (mx + mn) / 2;
  let h = 0, s = 0;
  if (d) {
    s = d / (1 - Math.abs(2 * l - 1));
    h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
    h = (h * 60 + 360) % 360;
  }
  return { h: Math.round(h), s: Math.round(s * 100), l: Math.round(l * 100) };
}
function formatVal(hex, raw) {
  const c = parseHex(hex);
  if (!c) return raw || '';
  if (st.fmt === 'rgb') return c.a < 1 ? 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + c.a + ')' : 'rgb(' + c.r + ',' + c.g + ',' + c.b + ')';
  if (st.fmt === 'hsl') {
    const x = toHsl(c);
    return c.a < 1 ? 'hsla(' + x.h + ',' + x.s + '%,' + x.l + '%,' + c.a + ')' : 'hsl(' + x.h + ',' + x.s + '%,' + x.l + '%)';
  }
  return hex.toUpperCase();
}

function render() {
  const term = (st.q || '').trim().toLowerCase();
  qClear.hidden = !term;
  let totalVisible = 0;

  groups.forEach(grp => {
    const catMatch = st.cat === 'all' || grp.dataset.cat === st.cat;
    let grpVisible = 0;
    grp.querySelectorAll('.ptile').forEach(tile => {
      const show = catMatch && (!term || (tile.dataset.search || '').includes(term));
      tile.hidden = !show;
      if (show) {
        grpVisible++;
        const vEl = tile.querySelector('.ptile-val');
        if (vEl) vEl.textContent = formatVal(tile.dataset.hex, tile.dataset.raw);
      }
    });
    grp.hidden = grpVisible === 0;
    if ((term || st.cat !== 'all') && grpVisible > 0) grp.open = true;
    const cnt = grp.querySelector('[data-grp-count]');
    if (cnt) cnt.textContent = String(grpVisible);
    totalVisible += grpVisible;
  });

  shownPill.textContent = String(totalVisible);
  emptyEl.hidden = totalVisible > 0;
  document.querySelectorAll('[data-fmt]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.fmt === st.fmt)));
  document.querySelectorAll('[data-cat]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.cat === st.cat)));
}

document.addEventListener('click', e => {
  const fmtBtn = e.target.closest('[data-fmt]');
  if (fmtBtn) { st.fmt = fmtBtn.dataset.fmt; save(); render(); return; }
  const catBtn = e.target.closest('[data-cat]');
  if (catBtn) { st.cat = catBtn.dataset.cat; save(); render(); return; }
  const actBtn = e.target.closest('[data-act]');
  if (!actBtn) return;
  const act = actBtn.dataset.act;
  if (act === 'copy') {
    const val = formatVal(actBtn.dataset.hex, actBtn.dataset.raw);
    vscode.postMessage({ type: 'copy', value: val });
    showSnack('Copied ' + val);
  } else if (act === 'exportCss') {
    vscode.postMessage({ type: 'exportCss' });
    showSnack('Exporting palette CSS…');
  } else if (act === 'reset') {
    st.q = ''; st.cat = 'all'; qEl.value = ''; save(); render();
  }
});

qEl.addEventListener('input', () => { st.q = qEl.value; save(); render(); });
qClear.addEventListener('click', () => { st.q = ''; qEl.value = ''; qEl.focus(); save(); render(); });
render();
`;

  return wrapSidebarDoc({
    title: 'Forest Ash Active Palette',
    css: PALETTE_EXTRA_CSS,
    body,
    script,
    nonce,
  });
}

/* ═══════════════════ 3. Custom Themes Sidebar ═══════════════════ */

function buildSidebarCustomThemesHtml(customs, activeLabel, options = {}) {
  const nonce = makeNonce(options);

  if (!Array.isArray(customs) || customs.length === 0) {
    const body = `<div class="empty-card">
      <div class="empty-emblem">${ICON.sparkle}</div>
      <h2>Create Your Own Palette</h2>
      <p>Generate a full VS Code 2026 theme from any hex color, import JSON, or craft one live in Theme Studio.</p>
      <div class="empty-btns">
        <button class="m3-pill primary" data-act="generate">${ICON.plus} Generate from Color</button>
        <button class="m3-pill tonal" data-act="studio">${ICON.studio} Open Theme Studio</button>
        <button class="m3-pill" data-act="import">${ICON.download} Import Theme JSON</button>
      </div>
    </div>`;

    const script = `
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-act]');
  if (!btn) return;
  vscode.postMessage({ type: btn.dataset.act });
});`;
    return wrapSidebarDoc({ title: 'Forest Ash Custom Themes', body, script, nonce });
  }

  const sorted = customs.slice().sort((a, b) => a.label.localeCompare(b.label));
  const darkCount = sorted.filter(t => t.isDark).length;
  const lightCount = sorted.length - darkCount;

  const renderCard = meta => {
    const isActive = meta.label === activeLabel;
    const isLight = !meta.isDark;
    const baseHex = safeHex(meta.baseColor, '#4a9eff');
    const c = meta.colors || {};
    const bg = safeHex(c['editor.background'], isLight ? '#f6f7f8' : '#121618');
    const fg = safeHex(c['editor.foreground'], isLight ? '#2b382d' : '#dce5df');
    const accent = safeHex(c['textLink.foreground'] || c['editorCursor.foreground'], baseHex);
    const sideBg = safeHex(c['sideBar.background'], bg);
    const cmdBg = safeHex(c['commandCenter.background'], isLight ? '#ffffff' : bg);
    const border = safeHex(c['sideBar.border'] || c['panel.border'], isLight ? '#d4dcd8' : '#2a3330');
    const hl = safeHex(c['editor.lineHighlightBackground'], isLight ? '#e9efed' : '#1b2226');
    const muted = safeHex(c['editorLineNumber.foreground'], isLight ? '#637870' : '#73857d');
    const statusBg = safeHex(c['statusBar.background'], sideBg);
    const statusFg = safeHex(c['statusBar.foreground'], fg);
    const btnBg = safeHex(c['button.background'], accent);
    const btnFg = readableOn(btnBg);
    const short = shortThemeName(meta.label);
    const syntax = meta.syntax || { keyword: accent, function: fg, string: accent, comment: muted, number: accent, type: accent };
    const dateStr = meta.generatedAt
      ? new Date(meta.generatedAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })
      : '';

    const swatches = [
      bg,
      sideBg,
      baseHex,
      safeHex(syntax.keyword, accent),
      safeHex(syntax.string, accent),
      safeHex(syntax.function, fg),
    ].map(col => `<i style="background:${col}"></i>`).join('');

    return `<article class="tcard${isActive ? ' active' : ''}"
      data-card="custom"
      data-label="${esc(meta.label)}"
      data-type="${isLight ? 'light' : 'dark'}"
      data-search="${esc((meta.label + ' ' + baseHex).toLowerCase())}"
      style="--ac:${accent};--btn-bg:${btnBg};--btn-fg:${btnFg};">
      ${renderMiniShell26({
        shortName: short,
        typeLabel: isLight ? 'Light' : 'Dark',
        bg, sideBg, cmdBg, border, hl, fg, muted, accent, statusBg, statusFg, syntax,
      })}
      <div class="tcard-meta">
        <div class="tcard-row">
          <div class="tcard-name-wrap">
            <span class="tcard-name" title="${esc(meta.label)}">${esc(short)}</span>
          </div>
          <span class="cr-badge">${esc(baseHex.toUpperCase())}</span>
        </div>
        ${dateStr ? `<div class="tcard-mood">${isLight ? 'Light' : 'Dark'} · Created ${esc(dateStr)}</div>` : ''}
        <div class="swatch-bar" aria-hidden="true">${swatches}</div>
        <div class="tcard-actions">
          ${isActive
            ? `<div class="active-pill">${ICON.check} Active</div>`
            : `<button class="apply-pill" data-act="apply" data-label="${esc(meta.label)}">Apply</button>`
          }
          <button class="icon-act" data-act="studio" data-label="${esc(meta.label)}" title="Edit in Theme Studio" aria-label="Edit ${esc(short)}">${ICON.sliders}</button>
          <button class="icon-act" data-act="duplicate" data-label="${esc(meta.label)}" title="Duplicate theme" aria-label="Duplicate ${esc(short)}">${ICON.copy}</button>
          <button class="icon-act" data-act="rename" data-label="${esc(meta.label)}" title="Rename theme" aria-label="Rename ${esc(short)}">${ICON.pencil}</button>
          <button class="icon-act" data-act="export" data-label="${esc(meta.label)}" title="Export theme JSON" aria-label="Export ${esc(short)}">${ICON.upload}</button>
          <button class="icon-act danger" data-act="delete" data-label="${esc(meta.label)}" title="Delete theme" aria-label="Delete ${esc(short)}">${ICON.trash}</button>
        </div>
      </div>
    </article>`;
  };

  const body = `
<header class="appbar">
  <div class="appbar-top">
    <div class="brand-row">
      <span class="brand-dot" aria-hidden="true"></span>
      <div class="brand-text">
        <div class="brand-title"><h1>Custom Themes</h1><span class="count-pill" id="shown-pill">${sorted.length}</span></div>
        <div class="brand-sub">Saved personal palettes</div>
      </div>
    </div>
  </div>
  <div class="quick-dock">
    <button class="m3-pill primary" data-act="generate">${ICON.plus} Generate</button>
    <button class="m3-pill tonal" data-act="studio">${ICON.studio} Studio</button>
    <button class="m3-pill" data-act="import">${ICON.download} Import</button>
  </div>
  <div class="search-box">
    <span class="search-ic">${ICON.search}</span>
    <input id="q" class="search-input" type="text" placeholder="Search custom themes…" aria-label="Search custom themes">
    <button id="q-clear" class="search-clear" type="button" hidden aria-label="Clear search">${ICON.clear}</button>
  </div>
  <div class="chip-bar" role="group" aria-label="Filter custom themes">
    <button class="chip" data-filter="all" aria-pressed="true">All <span class="chip-n">${sorted.length}</span></button>
    <button class="chip" data-filter="dark" aria-pressed="false">Dark <span class="chip-n">${darkCount}</span></button>
    <button class="chip" data-filter="light" aria-pressed="false">Light <span class="chip-n">${lightCount}</span></button>
  </div>
</header>
<main class="content">
  <div class="cards" id="custom-grid">${sorted.map(renderCard).join('')}</div>
  <div id="empty-state" class="empty-card" hidden>
    <div class="empty-emblem">${ICON.search}</div>
    <h2>No custom themes match</h2>
    <p>Try clearing your search or filter selection.</p>
    <div class="empty-btns"><button class="m3-pill tonal" data-act="reset-filters">Clear Filters</button></div>
  </div>
</main>`;

  const script = `
const st = Object.assign({ filter: 'all', q: '' }, vscode.getState() || {});
const qEl = document.getElementById('q');
const qClear = document.getElementById('q-clear');
const shownPill = document.getElementById('shown-pill');
const emptyEl = document.getElementById('empty-state');
const cards = [...document.querySelectorAll('[data-card="custom"]')];
qEl.value = st.q || '';

function save() { vscode.setState(st); }
function render() {
  const term = (st.q || '').trim().toLowerCase();
  qClear.hidden = !term;
  let visible = 0;
  cards.forEach(card => {
    const ok = (st.filter === 'all' || card.dataset.type === st.filter)
      && (!term || (card.dataset.search || '').includes(term));
    card.hidden = !ok;
    if (ok) visible++;
  });
  shownPill.textContent = String(visible);
  emptyEl.hidden = visible > 0;
  document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.filter === st.filter)));
}

document.addEventListener('click', e => {
  const fBtn = e.target.closest('[data-filter]');
  if (fBtn) { st.filter = fBtn.dataset.filter; save(); render(); return; }

  const actBtn = e.target.closest('[data-act]');
  if (actBtn) {
    const act = actBtn.dataset.act;
    const label = actBtn.dataset.label || '';
    if (act === 'reset-filters') { st.q = ''; st.filter = 'all'; qEl.value = ''; save(); render(); return; }
    if (act === 'apply' && label) {
      vscode.postMessage({ type: 'apply', label });
      showSnack('Applied ' + label.replace(/^Forest Ash\\s*/i, ''));
      return;
    }
    vscode.postMessage({ type: act, label: label || undefined });
    return;
  }

  const card = e.target.closest('[data-card="custom"]');
  if (card && card.dataset.label) {
    vscode.postMessage({ type: 'apply', label: card.dataset.label });
    showSnack('Applied ' + card.dataset.label.replace(/^Forest Ash\\s*/i, ''));
  }
});

qEl.addEventListener('input', () => { st.q = qEl.value; save(); render(); });
qClear.addEventListener('click', () => { st.q = ''; qEl.value = ''; qEl.focus(); save(); render(); });
render();
`;

  return wrapSidebarDoc({ title: 'Forest Ash Custom Themes', body, script, nonce });
}

module.exports = {
  buildSidebarPreviewHtml,
  buildSidebarPaletteHtml,
  buildSidebarCustomThemesHtml,
  SIDEBAR_PALETTE_GROUPS,
  groupSidebarColors,
};
