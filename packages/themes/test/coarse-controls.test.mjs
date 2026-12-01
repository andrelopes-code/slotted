import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

/**
 * Under a coarse pointer the compiled theme raises md and lg controls to the
 * comfortable target. Their sides kept the density's value: a compact md
 * button stood 44 px tall with 10 px sides, at 0.23 of its height.
 */
const css = await readFile(new URL('../dist/default.css', import.meta.url), 'utf8');
const coarse = css.slice(css.indexOf('@media (pointer: coarse)'));
const COMFORTABLE = 44;

for (const density of ['comfortable', 'compact', 'dense']) {
  test(`a ${density} md and lg control keeps sides of at least 0.35 of its height on a finger`, () => {
    for (const size of ['md', 'lg']) {
      const height = resolve(read(density, `--slotted-control-height-${size}`));
      const side = resolve(read(density, `--slotted-control-padding-inline-${size}`));

      assert.equal(height, COMFORTABLE, `${size} height`);
      assert.ok(side / height >= 0.35, `${size}: ${side} on ${height}`);
    }
  });
}

/** A token's value in the coarse block of a density. */
function read(density, token) {
  const block = coarse.slice(coarse.indexOf(`[data-slotted-density="${density}"]`));
  const body = block.slice(block.indexOf('{') + 1, block.indexOf('}'));
  const match = new RegExp(`${token}:\\s*([^;]+);`).exec(body);
  assert.ok(match, `${token} under ${density}`);

  return match[1];
}

/** A length of px, `max()` and `calc()` at the comfortable target, in pixels. */
function resolve(value) {
  const expression = value
    .replaceAll('var(--slotted-target-comfortable)', String(COMFORTABLE))
    .replaceAll('px', '')
    .replaceAll('max(', 'Math.max(')
    .replaceAll('calc(', '(');
  assert.match(expression, /^(Math\.max|[\d\s.,*()+\-/])+$/, value);

  return Function(`return ${expression};`)();
}
