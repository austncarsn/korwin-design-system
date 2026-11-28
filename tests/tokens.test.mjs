import test from 'node:test';
import assert from 'node:assert/strict';
import { contrast, luminance, palette, themes, themeVariables, textPairs, exportCss, foundations, paletteGroups, swatchContrast } from '../src/v3/tokens.mjs';

test('WCAG reference points and symmetry', () => {
  assert.equal(contrast('#000000', '#FFFFFF'), 21);
  assert.equal(contrast('#151515', '#151515'), 1);
  assert.equal(contrast('#151515', '#F4FAFF'), contrast('#F4FAFF', '#151515'));
  assert.throws(() => luminance('red'));
});
for (const [mode, semantic] of Object.entries(themes)) {
  test(mode + ': normal text pairs reach 4.5:1', () => {
    for (const [fg, bg] of textPairs) assert.ok(contrast(semantic[fg], semantic[bg]) >= 4.5, fg + '/' + bg);
  });
  test(mode + ': focus, input and error boundaries reach 3:1 on both surfaces', () => {
    for (const fg of ['focus', 'border', 'error']) for (const bg of ['canvas', 'surface']) {
      assert.ok(contrast(semantic[fg], semantic[bg]) >= 3, fg + '/' + bg);
    }
  });
}
test('theme and export contracts', () => {
  assert.deepEqual(Object.keys(themes.light).sort(), Object.keys(themes.dark).sort());
  assert.equal(themeVariables('light')['--color-powder-white'], palette['powder-white']);
  assert.throws(() => themeVariables('unknown'));
  const css = exportCss();
  for (const mode of ['light', 'dark']) assert.ok(css.includes('[data-theme=' + mode + ']'));
  for (const [key, value] of Object.entries(themeVariables('dark'))) assert.ok(css.includes(key + ': ' + value + ';'));
});

test('palette groups partition the eight swatches exactly once', () => {
  const keys = paletteGroups.flatMap(group => group.keys);
  assert.deepEqual([...keys].sort(), Object.keys(palette).sort());
  assert.equal(new Set(keys).size, keys.length);
});
test('every swatch badge describes a real AA contrast pair', () => {
  for (const background of Object.values(palette)) {
    const badge = swatchContrast(background);
    assert.ok([palette.ink, palette['powder-white']].includes(badge.foreground));
    assert.equal(badge.ratio, contrast(badge.foreground, background));
    assert.equal(badge.ratio, Math.max(contrast(palette.ink, background), contrast(palette['powder-white'], background)));
    assert.equal(badge.passes, badge.ratio >= 4.5);
    assert.ok(badge.passes);
  }
});
test('geometry, accent and dark surface contracts', () => {
  assert.equal(foundations['radius-architectural'], '2px');
  assert.equal(foundations.stroke, '1px');
  assert.equal(foundations['grain-opacity'], '0.025');
  assert.equal(foundations['display-tracking'], '-0.03em');
  assert.equal(foundations['display-leading'], '1.05');
  assert.equal(foundations['metadata-tracking'], '0.08em');
  assert.equal(themes.dark.canvas, '#0E100F');
  assert.equal(themes.dark.surface, '#171A18');
  assert.equal(themes.dark.hairline, 'rgba(255,255,255,0.10)');
  for (const theme of Object.values(themes)) {
    assert.equal(theme.primary, palette['court-green']);
    assert.notEqual(theme.error, palette['signal-red']);
  }
});
