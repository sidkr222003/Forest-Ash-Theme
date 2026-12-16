'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const {
  buildSidebarPreviewHtml,
  buildSidebarPaletteHtml,
  buildSidebarCustomThemesHtml,
  groupSidebarColors,
} = require('../src/sidebarWebviews');

test('sidebar preview renders Android M3 controls, 2026 mini shell previews, and escapes labels', () => {
  const html = buildSidebarPreviewHtml([
    {
      label: 'Forest Ash <script>xss</script>',
      bg: '#0e1412',
      fg: '#dce5df',
      accent: '#94c071',
      sideBg: '#141c19',
      cmdBg: '#1f2724',
      border: '#2e3633',
      statusBg: '#141c19',
      statusFg: '#dce5df',
      buttonBg: '#2d6f5f',
      syntax: { keyword: '#d6b56c', string: '#6faf97', function: '#8fc3d8', comment: '#8fa79a', number: '#a2d9bc', type: '#9ee0ba' },
      mood: 'Calm evergreen',
      typeLabel: 'Dark',
    },
  ], 'Forest Ash <script>xss</script>', { nonce: 'testnonce', favorites: ['Forest Ash <script>xss</script>'] });

  assert.match(html, /script-src 'nonce-testnonce'/);
  assert.match(html, /class="shell26"/);
  assert.match(html, /class="s26-cmd"/);
  assert.match(html, /data-filter="fav"/);
  assert.match(html, /data-act="studio"/);
  assert.match(html, /Active/);
  assert.doesNotMatch(html, /<script>xss<\/script>/);
  assert.doesNotMatch(html, /onclick=/);
});

test('sidebar palette groups 2026 shell and chat tokens and supports HEX/RGB/HSL switcher', () => {
  const colors = {
    'editor.background': '#0E1412',
    'editor.foreground': '#DCE5DF',
    'sideBar.background': '#141C19',
    'commandCenter.background': '#1F2724',
    'chat.requestBubbleBackground': '#94C07124',
    'textLink.foreground': '#94C071',
    'button.background': '#2D6F5F',
  };
  const groups = groupSidebarColors(colors);
  assert.ok(groups.some(g => g.grp.id === 'commandCenter'));
  assert.ok(groups.some(g => g.grp.id === 'chat'));

  const html = buildSidebarPaletteHtml('Forest Ash', colors, { nonce: 'palnonce' });
  assert.match(html, /script-src 'nonce-palnonce'/);
  assert.match(html, /data-fmt="rgb"/);
  assert.match(html, /data-fmt="hsl"/);
  assert.match(html, /Command Center/);
  assert.match(html, /Chat &amp; AI Agents/);
  assert.match(html, /Core Identity/);
});

test('sidebar custom themes renders empty state and populated real-color 2026 cards', () => {
  const emptyHtml = buildSidebarCustomThemesHtml([], null, { nonce: 'empnonce' });
  assert.match(emptyHtml, /Generate from Color/);
  assert.match(emptyHtml, /Open Theme Studio/);
  assert.match(emptyHtml, /Import Theme JSON/);

  const populatedHtml = buildSidebarCustomThemesHtml([
    {
      label: 'Forest Ash Ocean',
      baseColor: '#4a9eff',
      isDark: true,
      generatedAt: Date.now(),
      colors: { 'editor.background': '#0e131a', 'editor.foreground': '#dce5ef', 'sideBar.background': '#131a24' },
      syntax: { keyword: '#4a9eff', string: '#e2b96c', function: '#94c071' },
    },
  ], 'Forest Ash', { nonce: 'popnonce' });

  assert.match(populatedHtml, /Forest Ash Ocean/);
  assert.match(populatedHtml, /class="shell26"/);
  assert.match(populatedHtml, /data-act="duplicate"/);
  assert.match(populatedHtml, /data-act="rename"/);
  assert.match(populatedHtml, /data-act="studio"/);
  assert.doesNotMatch(populatedHtml, /onclick=/);
});
