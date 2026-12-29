import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

const SOURCE = import.meta.dirname;
/** What an SVG stroke takes as a length or as a plain number. */
const STROKE = /(?:^|[\s;{])(stroke-(?:dasharray|dashoffset|width))\s*:\s*([^;}]+)/g;
const DECLARED = /(?:^|[\s;{])(--[\w-]+)\s*:\s*([^;}]+)/g;
const REGISTERED = /@property\s+(--[\w-]+)/g;
const MATH = /\b(?:calc|min|max|clamp|round|abs|sqrt)\(/;
const LENGTH = /\d(?:px|r?em|cq[iwbh]|%|v[wh])\b|\d%/;

/**
 * Firefox takes a calculation there only when it comes to a length. One that
 * comes to a number is refused with the whole declaration: a dash is `none`, so
 * a line that says 62 percent is drawn whole. `calc(… * 1px)` draws the same
 * stroke in every browser, and so does a registered number, which is a plain
 * number by the time it is read.
 */
test('no stroke is a calculation without a unit', () => {
  const refused = sheets().flatMap(({ name, css }) => unitless(css).map((at) => `${name}: ${at}`));

  assert.deepEqual(refused, []);
});

test('the check sees a number through a property, and lets a length and a registered number pass', () => {
  assert.equal(unitless('a { stroke-dasharray: calc(100 - var(--_a)) 100; }').length, 1);
  assert.equal(unitless('a { --_a: calc(1 / 2); stroke-width: var(--_a); }').length, 1);
  assert.equal(unitless('a { stroke-dasharray: calc((100 - var(--_a)) * 1px) 100; }').length, 0);
  assert.equal(
    unitless('@property --_a { } a { --_a: calc(1 / 2); stroke-width: var(--_a); }').length,
    0,
  );
});

function unitless(source) {
  const css = source.replace(/\/\*[\s\S]*?\*\//g, '');
  const registered = new Set([...css.matchAll(REGISTERED)].map(([, name]) => name));
  const values = Map.groupBy(css.matchAll(DECLARED), ([, name]) => name);

  return [...css.matchAll(STROKE)]
    .filter(([, , value]) => isNumber(value, new Set()))
    .map(([, property, value]) => `${property}: ${value.replace(/\s+/g, ' ').trim()}`);

  /** A calculation with no length in it, there or in what it reads. */
  function isNumber(value, seen) {
    if (MATH.test(value)) return !hasLength(value, new Set());

    return names(value).some((name) => {
      if (registered.has(name) || seen.has(name)) return false;
      seen.add(name);

      return (values.get(name) ?? []).some(([, , next]) => isNumber(next, seen));
    });
  }

  function hasLength(value, seen) {
    /* The angle of two lengths is their ratio, a number. */
    if (value.includes('atan2(')) return false;
    if (LENGTH.test(value)) return true;

    return names(value).some((name) => {
      if (seen.has(name)) return false;
      seen.add(name);

      return (values.get(name) ?? []).some(([, , next]) => hasLength(next, seen));
    });
  }
}

function names(value) {
  return [...value.matchAll(/var\(\s*(--[\w-]+)/g)].map(([, name]) => name);
}

function sheets() {
  return readdirSync(SOURCE, { recursive: true })
    .filter((name) => name.endsWith('.css'))
    .map((name) => ({ css: readFileSync(join(SOURCE, name), 'utf8'), name }));
}
