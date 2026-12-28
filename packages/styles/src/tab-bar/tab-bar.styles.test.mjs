import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

const css = readFileSync(new URL('./tab-bar.css', import.meta.url), 'utf8').replace(
  /\/\*[\s\S]*?\*\//g,
  '',
);
const contract = JSON.parse(
  readFileSync(
    new URL('../../../../specs/components/tab-bar/contract.json', import.meta.url),
    'utf8',
  ),
);

test('reads the breakpoint the contract states, and no other', () => {
  const conditions = [...css.matchAll(/@container slotted-tab-bar \(([^)]*)\)/g)].map(
    ([, condition]) => condition,
  );

  assert.ok(conditions.length > 0);
  assert.deepEqual([...new Set(conditions)], [`width >= ${contract.container.at}px`]);
});

/**
 * The bar crosses the screen over moving text. A scale redraws its words at every size between the
 * two, and a layout property moves it on the main thread: both read as a blur and a tremor.
 */
test('leaves and comes back by position and opacity alone', () => {
  const concealed = rules().filter(({ selector }) => selector.includes('[data-concealed]'));

  assert.ok(concealed.length > 0);
  for (const { selector, declarations } of concealed) {
    for (const [property, value] of declarations) {
      assert.match(property, /^(opacity|transition|translate)$/, `${selector} sets ${property}`);
      if (property !== 'transition') continue;

      const moved = value.split(',').map((part) => part.trim().split(' ')[0]);
      assert.deepEqual(
        moved.filter((name) => name !== 'opacity' && name !== 'translate'),
        [],
        selector,
      );
    }
  }
});

test('takes the motion of the way in and of the way out from hooks of its own', () => {
  for (const way of ['enter', 'exit']) {
    for (const part of ['duration', 'easing']) {
      assert.ok(css.includes(`var(--slotted-tab-bar-${way}-${part},`), `${way} ${part}`);
    }
  }
});

/** The rules of the sheet, each with its declarations in order. */
function rules() {
  return [...css.matchAll(/([^{}]+)\{([^{}]*)\}/g)].map(([, selector, body]) => ({
    selector: selector.replace(/\s+/g, ' ').trim(),
    declarations: body
      .split(';')
      .map((line) => line.replace(/\s+/g, ' ').trim())
      .filter(Boolean)
      .map((line) => [line.slice(0, line.indexOf(':')), line.slice(line.indexOf(':') + 1).trim()]),
  }));
}
