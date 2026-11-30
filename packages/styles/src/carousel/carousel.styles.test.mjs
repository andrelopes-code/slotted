import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const css = readFileSync(new URL('./carousel.css', import.meta.url), 'utf8');
const normalized = css
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\s*([{};,:])\s*/g, '$1');

/** The declarations of every rule whose selector list holds `selector`. */
function declarationsFor(selector) {
  return [...normalized.matchAll(/([^{}]+)\{([^{}]*)\}/g)]
    .filter(([, selectors]) => selectors.split(',').some((one) => one.trim() === selector))
    .map(([, , body]) => body)
    .join(';');
}

/**
 * A carousel that does not rotate keeps its rotation control under `hidden`.
 * The sheet sets `display: inline-flex` on the control, and an author rule
 * beats the user agent's `[hidden] { display: none }`.
 */
test('takes a hidden rotation control out of the bar', () => {
  const selector = '[data-ui-carousel] [data-part-autoplay][hidden]';
  assert.match(declarationsFor(selector), /display:none/, 'autoplay[hidden] is still drawn');
});

/** Two 68-pixel cards stood at the top of two 152-pixel bands: a slide fills its band. */
test('lets what a vertical slide holds fill its band', () => {
  const selector =
    "[data-ui-carousel][data-orientation='vertical'] > [data-part-viewport] > [data-part-slide]";
  assert.match(declarationsFor(selector), /display:grid/);
  assert.match(declarationsFor(selector), /grid-template-rows:minmax\(0,\s?1fr\)/);
});
