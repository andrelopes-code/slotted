import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

import { transform } from 'lightningcss';

/**
 * A minifier folds `animation` and a following `animation-timeline` into one
 * `animation` shorthand that names the timeline. Chrome does not take a
 * timeline in the shorthand and drops the whole declaration: in an
 * application's production build the sheet's scrim stopped following the
 * sheet, and stood whole until a travel took it over. The rules spell the
 * scroll-driven animations out in longhands, which the minifier keeps apart.
 */
const ROOT = new URL('./', import.meta.url);
const SHORTHAND = /(?:^|[;{])animation:([^;}]*)/g;
const TIMELINE = /--[\w-]+|scroll\(|view\(/;
const VARIABLE = /var\([^()]*(?:\([^()]*\)[^()]*)*\)/g;

/** The `animation` shorthands that name a timeline, `var()` references left out. */
function timelinesInShorthand(css) {
  return [...css.matchAll(SHORTHAND)]
    .map(([, value]) => value)
    .filter((value) => TIMELINE.test(value.replaceAll(VARIABLE, '')));
}

test('keeps every animation timeline out of the minified animation shorthand', () => {
  const files = readdirSync(ROOT, { recursive: true }).filter((path) => path.endsWith('.css'));

  for (const path of files) {
    const code = readFileSync(new URL(path, ROOT));
    if (!code.includes('animation-timeline')) continue;

    const minified = transform({
      code,
      filename: path,
      minify: true,
      targets: { chrome: 115 << 16 },
    }).code.toString();

    assert.deepEqual(
      timelinesInShorthand(minified),
      [],
      `${path} minifies a timeline into the shorthand`,
    );
  }
});
