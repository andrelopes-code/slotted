import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const css = readFileSync(new URL('./progress-indicator.css', import.meta.url), 'utf8');
const declarations = css
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\s*([{};,:>])\s*/g, '$1');

const root = '[data-ui-progress-indicator][data-part-root]';

/** The declaration block of the rule whose selector is exactly `selector`. */
function block(selector) {
  const start = declarations.indexOf(`}${selector}{`);
  assert.notEqual(start, -1, `no rule for ${selector}`);
  const open = start + selector.length + 2;
  return declarations.slice(open, declarations.indexOf('}', open));
}

const thickness = (body) =>
  body.match(
    /--_thickness:var\(--slotted-progress-indicator-thickness,var\((--slotted-space-\d)/,
  )?.[1];

test('the bar thickness steps 4, 6 and 8 pixels: no size draws a 2-pixel hairline', () => {
  assert.equal(thickness(block(`${root}[data-size='sm']`)), '--slotted-space-2');
  assert.equal(thickness(block(`${root}[data-size='lg']`)), '--slotted-space-4');
  const base = declarations.match(
    /\[data-ui-progress-indicator\]\[data-part-root\]\{([^}]*--_thickness[^}]*)\}/,
  );
  assert.ok(base, 'no base rule declares --_thickness');
  assert.equal(thickness(base[1]), '--slotted-space-3');
  assert.doesNotMatch(declarations, /--_thickness:[^;]*--slotted-space-1\b/);
});

/**
 * A strip a few pixels tall cannot take a box's radius, which the browser
 * scales to half the strip: the edge bar clips its ends one radius deep.
 */
test('cuts the ends of an edge bar to the corners of its box', () => {
  assert.match(css, /--_box-radius: var\(--slotted-progress-indicator-box-radius, 0px\);/);
  assert.match(
    css,
    /\[data-placement='edge-start'\] \{\s*--_shown: inset\(\s*0 0 calc\(-1 \* var\(--_box-radius\)\) 0 round var\(--_box-radius\) var\(--_box-radius\) 0 0\s*\);/,
  );
  assert.match(
    css,
    /\[data-placement='edge-end'\] \{\s*--_shown: inset\(\s*calc\(-1 \* var\(--_box-radius\)\) 0 0 0 round 0 0 var\(--_box-radius\) var\(--_box-radius\)\s*\);/,
  );
});

/** Under a theme that rounds nothing the loader drew a soft shape on a disc. */
test('draws the loader with corners when the theme rounds nothing', () => {
  const query = css.indexOf(
    '@container style(--slotted-radius-lg: 0px) or style(--slotted-radius-lg: 0)',
  );

  assert.ok(query > 0);
  assert.match(css.slice(query), /slotted-loader-morph-sharp/);
  assert.match(
    readFileSync(new URL('../loader-shape/loader-shape.css', import.meta.url), 'utf8'),
    /@keyframes slotted-loader-morph-sharp/,
  );
});
