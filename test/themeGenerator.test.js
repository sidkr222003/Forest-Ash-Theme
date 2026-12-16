'use strict';

const assert = require('node:assert/strict');
const test = require('node:test');
const chroma = require('chroma-js');
const { generateThemeJson } = require('../src/themeGenerator');
const { validateThemeJson } = require('../src/themeValidation');
const { buildPalette, EXPORT_TARGETS } = require('../src/themeExporter');

const SAMPLE_COLORS = ['#4a9eff', '#ff5a5f', '#f5b700', '#3fb950', '#a371f7', '#888888'];

test('themeGenerator produces valid, contrast-safe VS Code 2026 themes across dark and light variants', () => {
  for (const isDark of [true, false]) {
    for (const hex of SAMPLE_COLORS) {
      const theme = generateThemeJson(`Custom ${hex}`, hex, isDark);
      assert.equal(validateThemeJson(theme), null);
      const c = theme.colors;
      const bg = c['editor.background'];
      const tbg = c['terminal.background'];

      // Modern 2026 shell keys exist and are non-transparent where visibility matters
      for (const key of [
        'focusBorder',
        'sideBar.border',
        'panel.border',
        'terminal.border',
        'commandCenter.background',
        'commandCenter.foreground',
        'commandCenter.border',
        'chat.requestBubbleBackground',
        'chat.editedFileForeground',
        'editorBracketMatch.foreground',
        'multiDiffEditor.headerBackground',
        'scmGraph.foreground1',
        'actionBar.toggledBackground',
        'radio.activeBackground',
        'charts.orange',
      ]) {
        assert.ok(c[key] && c[key] !== '#00000000', `${hex} (${isDark ? 'dark' : 'light'}): ${key} missing or transparent`);
      }

      // Contrast checks
      assert.ok(chroma.contrast(c['editor.foreground'], bg) >= 7.0);
      assert.ok(chroma.contrast('#ffffff', c['button.background']) >= 4.5);
      assert.ok(chroma.contrast('#ffffff', c['button.hoverBackground']) >= 4.5);
      assert.ok(chroma.contrast('#ffffff', c['statusBar.debuggingBackground']) >= 4.5);
      assert.ok(chroma.contrast(c['editorError.foreground'], bg) >= 4.5);
      assert.ok(chroma.contrast(c['editorWarning.foreground'], bg) >= 4.5);
      assert.ok(chroma.contrast(c['terminal.ansiWhite'], tbg) >= 4.5);
      assert.ok(chroma.contrast(c['terminal.ansiBrightWhite'], tbg) >= 4.5);
      assert.ok(chroma.contrast(c['terminal.ansiBrightYellow'], tbg) >= 4.4);
    }
  }
});

test('themeExporter produces opaque 6-digit selection colors and valid output for all targets', () => {
  const generated = generateThemeJson('Test Export', '#4a9eff', false);
  const palette = buildPalette(generated, { label: 'Test Export', isDark: false });
  assert.match(palette.selection, /^#[0-9A-F]{6}$/);
  for (const target of EXPORT_TARGETS) {
    const output = target.export(palette);
    assert.ok(output.length > 50, `${target.id} produced empty export`);
    assert.doesNotMatch(output, /#[0-9a-f]{9,}/i, `${target.id} produced malformed >8-digit hex`);
  }
});
