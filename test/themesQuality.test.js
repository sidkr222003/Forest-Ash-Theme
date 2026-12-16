'use strict';

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const test = require('node:test');
const { validateThemeJson } = require('../src/themeValidation');

function parseHex(hex) {
  const m = /^#([0-9a-f]{6})([0-9a-f]{2})?$/i.exec(String(hex || '').trim());
  if (!m) return null;
  return {
    r: parseInt(m[1].slice(0, 2), 16),
    g: parseInt(m[1].slice(2, 4), 16),
    b: parseInt(m[1].slice(4, 6), 16),
    a: m[2] ? parseInt(m[2], 16) / 255 : 1,
  };
}

function lum(rgb) {
  const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
  return 0.2126 * f(rgb.r) + 0.7152 * f(rgb.g) + 0.0722 * f(rgb.b);
}

function contrast(fgHex, bgHex) {
  const f = parseHex(fgHex);
  const b = parseHex(bgHex);
  if (!f || !b) return 0;
  const blended = f.a < 1
    ? { r: f.r * f.a + b.r * (1 - f.a), g: f.g * f.a + b.g * (1 - f.a), b: f.b * f.a + b.b * (1 - f.a) }
    : f;
  const l1 = lum(blended);
  const l2 = lum(b);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

const REQUIRED_2026_KEYS = [
  'foreground',
  'focusBorder',
  'widget.shadow',
  'widget.border',
  'sideBar.foreground',
  'sideBar.border',
  'sideBarTitle.background',
  'sideBarStickyScroll.background',
  'titleBar.activeForeground',
  'titleBar.inactiveForeground',
  'titleBar.border',
  'commandCenter.background',
  'commandCenter.foreground',
  'commandCenter.border',
  'commandCenter.activeBackground',
  'activityBar.border',
  'activityBarTop.foreground',
  'tab.activeBorderTop',
  'panel.border',
  'panelTitle.border',
  'panelStickyScroll.background',
  'terminal.border',
  'statusBar.border',
  'statusBarItem.remoteBackground',
  'editorBracketMatch.foreground',
  'chat.requestBubbleBackground',
  'chat.slashCommandBackground',
  'chat.editedFileForeground',
  'chat.linesAddedForeground',
  'chat.linesRemovedForeground',
  'inlineChatInput.focusBorder',
  'editorMinimap.inlineChatInserted',
  'multiDiffEditor.headerBackground',
  'scmGraph.foreground1',
  'actionBar.toggledBackground',
  'radio.activeBackground',
  'charts.orange',
];

const MONOKAI_LEFTOVERS = new Set([
  '#272822', '#414339', '#75715e', '#3e3d32', '#f92672',
  '#90274a', '#848528', '#e2e22e', '#1e1f1c', '#34352f',
]);

test('all 21 built-in themes pass schema, 2026 shell keys, hygiene, and WCAG contrast checks', () => {
  const themesDir = path.join(__dirname, '..', 'themes');
  const files = fs.readdirSync(themesDir).filter(f => f.endsWith('.json')).sort();
  assert.equal(files.length, 21);

  for (const file of files) {
    const theme = JSON.parse(fs.readFileSync(path.join(themesDir, file), 'utf8'));
    const c = theme.colors;
    assert.equal(validateThemeJson(theme), null, `${file}: invalid theme JSON`);

    // Translucent shadow & non-transparent focus border
    assert.equal(c['widget.shadow'].length, 9, `${file}: widget.shadow must have alpha channel`);
    assert.notEqual(c['focusBorder'], '#00000000', `${file}: focusBorder must be visible`);

    // Required modern VS Code 2026 shell keys
    for (const key of REQUIRED_2026_KEYS) {
      assert.ok(c[key], `${file}: missing modern key ${key}`);
    }

    // No Monokai leftover colors
    for (const [key, value] of Object.entries(c)) {
      assert.ok(
        !MONOKAI_LEFTOVERS.has(value.slice(0, 7).toLowerCase()),
        `${file}: Monokai leftover ${key}=${value}`
      );
    }

    // Core UI & diagnostic WCAG contrast
    assert.ok(contrast(c['editor.foreground'], c['editor.background']) >= 7.0, `${file}: editor contrast`);
    assert.ok(contrast(c['sideBar.foreground'], c['sideBar.background']) >= 5.5, `${file}: sideBar contrast`);
    assert.ok(contrast(c['titleBar.activeForeground'], c['titleBar.activeBackground']) >= 5.5, `${file}: titleBar contrast`);
    assert.ok(contrast(c['tab.inactiveForeground'], c['tab.inactiveBackground']) >= 4.5, `${file}: inactive tab contrast`);
    assert.ok(contrast(c['commandCenter.foreground'], c['commandCenter.background']) >= 4.5, `${file}: commandCenter contrast`);
    assert.ok(contrast(c['button.foreground'], c['button.background']) >= 4.5, `${file}: button contrast`);
    assert.ok(contrast(c['button.background'], c['sideBar.background']) >= 2.0, `${file}: button visible on sidebar`);
    assert.ok(contrast(c['badge.foreground'], c['badge.background']) >= 4.5, `${file}: badge contrast`);
    assert.ok(contrast(c['badge.background'], c['sideBar.background']) >= 2.0, `${file}: badge visible on sidebar`);
    assert.ok(contrast(c['progressBar.background'], c['sideBar.background']) >= 2.5, `${file}: progressBar visible`);
    assert.ok(contrast(c['inputValidation.errorForeground'], c['inputValidation.errorBackground']) >= 4.5, `${file}: error validation contrast`);
    assert.ok(contrast(c['inputValidation.warningForeground'], c['inputValidation.warningBackground']) >= 4.5, `${file}: warning validation contrast`);
    assert.ok(contrast(c['terminal.foreground'], c['terminal.background']) >= 7.0, `${file}: terminal fg contrast`);
    assert.ok(contrast(c['terminal.ansiRed'], c['terminal.background']) >= 4.4, `${file}: ansiRed contrast`);
    assert.ok(contrast(c['terminal.ansiWhite'], c['terminal.background']) >= 4.4, `${file}: ansiWhite contrast`);
    assert.ok(contrast(c['editorError.foreground'], c['editor.background']) >= 4.4, `${file}: editorError contrast`);
    assert.ok(contrast(c['editorWarning.foreground'], c['editor.background']) >= 4.4, `${file}: editorWarning contrast`);
    assert.ok(contrast(c['textLink.foreground'], c['editor.background']) >= 4.4, `${file}: textLink contrast`);
  }
});
