import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const css = readFileSync(new URL('./drawer.css', import.meta.url), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ');

/** Every rule as its selector list and its declarations. */
const rules = [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector, body]) => ({
  selectors: selector.split(',').map((part) => part.trim()),
  body,
}));

/**
 * On an inline side the grip is a dot matrix: dots in `currentColor` drawn by a
 * gradient over a transparent box. A state that writes `background-color` on
 * it fills the box, and the grip turned into a solid block under the hand,
 * under hover and under focus — reported on every story that rendered the
 * separator. The states of that picture recolor the ink, as `splitter`'s do.
 */
test('recolors the dot grip in its states and never fills its box', () => {
  const offenders = rules.filter(
    ({ body, selectors }) =>
      /background-color/.test(body) &&
      selectors.some(
        (selector) =>
          /\[data-part-grip\]/.test(selector) &&
          /:hover|:focus-visible|\[data-dragging\]/.test(selector) &&
          !/\[data-side='(top|bottom)'\]/.test(selector),
      ),
  );
  assert.deepEqual(
    offenders.map(({ selectors }) => selectors.join(', ')),
    [],
    'a grip state that can reach an inline side fills the dot matrix',
  );
});

/** The body scrolls under the footer, so a material footer needs a filter of its own; reduced transparency drops it. */
test('filters the footer’s backdrop from its own token, except under reduced transparency', () => {
  const footer = '[data-ui-drawer] > [data-part-panel] > [data-part-footer]';
  assert.ok(
    rules.some(
      ({ body, selectors }) =>
        selectors.includes(footer) &&
        body.includes('backdrop-filter: var(--slotted-drawer-footer-backdrop-filter, none);'),
    ),
  );
  const formFooter = '[data-ui-drawer] > [data-part-panel] > form > [data-part-footer]';
  assert.ok(
    css.includes(
      `@media (prefers-reduced-transparency: reduce), (forced-colors: active) { ${formFooter}, ${footer} { -webkit-backdrop-filter: none; backdrop-filter: none; } }`,
    ),
  );
});

/**
 * On an inline side the separator is a rail: the panel pads that edge by the
 * gutter and the separator stands in the padding, so no row and no rule runs
 * under it. Laid over the rows the rules crossed its grip; centered on the
 * border it stood half over the page.
 */
test('stands an inline-side separator in a rail the panel pads for it', () => {
  for (const [side, edge] of [
    ['start', 'end'],
    ['end', 'start'],
  ]) {
    const panel = `[data-ui-drawer][data-side='${side}'] > [data-part-panel]:has(> [data-part-resizer]) {`;
    const at = css.indexOf(panel);

    assert.ok(at >= 0, `no rail rule for side ${side}`);
    const body = css.slice(at, css.indexOf('}', at));

    assert.match(body, new RegExp(`padding-inline-${edge}: var\\(--_resizer-thickness\\)`));
    assert.match(body, new RegExp(`--_row-padding-inline-${edge}: var\\(--_padding-inline\\)`));
    assert.doesNotMatch(
      body,
      /overflow/,
      'the panel keeps its clip, so nothing stands past its edge',
    );
  }
});
