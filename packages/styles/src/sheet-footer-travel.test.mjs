import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

/**
 * A sheet that scrolls with its layer closes by landing the scroll at once and
 * sliding the panel with a transform, which sticky positioning ignores. A
 * footer stuck to the foot of the screen then stuck to the panel's top for the
 * whole way down, unless its inset takes back the travel the engine writes in
 * `--slotted-sheet-travel`. Every sheet footer that sticks to the foot reads it.
 */
const FOOTERS = [
  ['sheet/sheet.css', /\[data-sheet='panel'\][\s\S]*?>\s*\[data-part-footer\]\s*\{([^{}]*)\}/],
  [
    'picker-panel/picker-panel.css',
    /\[data-ui-picker-panel\]\[data-presentation='sheet'\]\s+\[data-part-footer\]\s*\{([^{}]*)\}/,
  ],
];

test('every sheet footer that sticks to the foot takes back the close travel', () => {
  for (const [path, rule] of FOOTERS) {
    const css = readFileSync(new URL(path, import.meta.url), 'utf8');
    const body = css.match(rule)?.[1];

    assert.ok(body, `${path} has no sheet footer rule`);
    assert.match(
      body,
      /inset-block-end:\s*calc\(0px - var\(--slotted-sheet-travel, 0px\)\)/,
      `${path} sheet footer`,
    );
  }
});

/**
 * A sheet footer stands on the sheet's own surface under its rule: the picker's
 * sunken ground read as a darker band that no drawer, action sheet or popover
 * sheet draws.
 */
test("a picker's sheet footer stands on the sheet's surface", () => {
  const css = readFileSync(new URL('picker-panel/picker-panel.css', import.meta.url), 'utf8');
  const body = css.match(FOOTERS[1][1])?.[1];

  assert.match(body ?? '', /background-color:\s*var\(--_sheet-surface\)/);
});
