import test from 'node:test';
import assert from 'node:assert/strict';
import { contrast, luminance, palette, themes, themeVariables, textPairs, exportCss } from '../src/v3/tokens.mjs';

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
  test(mode + ': focus and input boundaries reach 3:1 on both surfaces', () => {
    for (const fg of ['focus', 'border']) for (const bg of ['canvas', 'surface']) {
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
