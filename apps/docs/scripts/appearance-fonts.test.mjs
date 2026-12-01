import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import test from 'node:test';

import { FONTS } from '../src/lib/appearance.ts';

const require = createRequire(import.meta.url);
const base = readFileSync(new URL('../src/layouts/Base.astro', import.meta.url), 'utf8');

/** Every family the site's own font imports declare. */
const loaded = new Set(
  [...base.matchAll(/^import '(@fontsource[^']*)';$/gm)].flatMap(([, specifier]) => {
    const css = readFileSync(require.resolve(specifier), 'utf8');

    return [...css.matchAll(/font-family: '([^']+)'/g)].map(([, family]) => family);
  }),
);

const firstFamily = (stack) => stack.split(',')[0].trim().replace(/^'|'$/g, '');

/**
 * A type the appearance inspector offers draws one face on every machine. Led
 * by installed faces alone, Humanist and Rounded both drew Calibri on Windows
 * and the default sans on Linux. System is the one type that is the machine's.
 */
test('each type leads with a web face the site loads', () => {
  for (const font of FONTS.filter(({ value }) => value !== 'system')) {
    assert.ok(loaded.has(firstFamily(font.stack)), `${font.value}: ${firstFamily(font.stack)}`);
  }
});

test('no two types lead with the same face', () => {
  const faces = FONTS.map(({ stack }) => firstFamily(stack));

  assert.equal(new Set(faces).size, faces.length, faces.join(', '));
});
