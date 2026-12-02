import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

/**
 * A family hides its closed layer (`content-visibility: hidden`) in the frame
 * it is told of a close. The hold animation of a travelling sheet applies a
 * frame or more later while the touch's momentum still scrolls the layer, and
 * a hidden layer has nothing to scroll: its scroll fell to the bottom for one
 * frame, the panel gone and the scrim clear, and came back. The travelling
 * layer declares itself visible above any family's rule, so no frame hides it.
 */
test('a travelling sheet layer declares itself visible, whatever its family hides', () => {
  const css = readFileSync(new URL('sheet/sheet.css', import.meta.url), 'utf8');
  const body = css.match(/\[data-sheet\]\[data-sheet-moving\]\s*\{([^{}]*)\}/)?.[1];

  assert.ok(body, 'sheet.css has no rule for a travelling layer');
  assert.match(body, /content-visibility:\s*visible\s*!important/);
  assert.match(body, /visibility:\s*visible\s*!important/);
});
