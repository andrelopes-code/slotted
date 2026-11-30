import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

/**
 * A control whose frame grows in the block axis — lines of text, rows of
 * chips — caps its corner at half its one-line height. With the control
 * radius of a pill theme (9999 pixels) the frame otherwise took half its
 * whole height, and its content ran past the curve. Measured in
 * `packages/react/src/test/growing-frames.browser.test.tsx`.
 */
const FRAMES = [
  ['textarea', '[data-ui-textarea][data-part-root]'],
  ['tags-input', '[data-ui-tags-input][data-part-root]'],
  ['multi-select', '[data-ui-multi-select][data-part-root]'],
  ['entity-picker', '[data-ui-entity-picker] > [data-part-control]'],
];

function sheet(family) {
  return readFileSync(new URL(`./${family}/${family}.css`, import.meta.url), 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ');
}

/** The declarations of the first rule whose selector list is exactly `selector`. */
function rule(css, selector) {
  for (const [, selectors, body] of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    if (selectors.split(',').some((one) => one.trim() === selector)) return body;
  }

  return '';
}

test('caps the corner of every frame that grows at half its one-line height', () => {
  for (const [family, selector] of FRAMES) {
    const radius = /border-radius:\s*min\(([^;]*)\);/.exec(rule(sheet(family), selector));
    assert.ok(radius, `${family}: the frame's radius is not capped`);
    assert.match(radius[1], /var\(--_height\) \/ 2\s*$/, `${family}: capped by something else`);
  }
});

/* The open list of the narrow wizard is a region, not a control. */
test('gives the open progress list of the wizard a container corner', () => {
  const body = rule(
    sheet('wizard'),
    '[data-ui-wizard] > [data-part-layout] > [data-part-progress][data-open] > [data-ui-stepper]',
  );
  assert.match(body, /border-radius:\s*var\(--slotted-radius-md/);
});
