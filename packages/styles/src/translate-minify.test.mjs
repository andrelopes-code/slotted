import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

import { transform } from 'lightningcss';

/**
 * A minifier reads `translate` as part of `transform`: a rule that sets both
 * came out with `transform` alone, and the `translate` it reset was gone. The
 * sheet's layer lost its `translate: none` that way, and a picker's own
 * entrance offset moved a closing sheet up by three pixels. Every rule that
 * sets both keeps its `translate` through minification.
 */
const ROOT = new URL('./', import.meta.url);
const BOTH =
  /(?:^|[;\s])translate\s*:[^;]*;[\s\S]*?(?:^|[;\s])transform\s*:|(?:^|[;\s])transform\s*:[^;]*;[\s\S]*?(?:^|[;\s])translate\s*:/;

test('keeps every translate that shares a rule with transform through minification', () => {
  const files = readdirSync(ROOT, { recursive: true }).filter((path) => path.endsWith('.css'));

  for (const path of files) {
    const css = readFileSync(new URL(path, ROOT), 'utf8');
    for (const [, body] of css.matchAll(/\{([^{}]*)\}/g)) {
      if (!BOTH.test(body)) continue;

      const minified = transform({
        code: Buffer.from(`.rule{${body}}`),
        filename: path,
        minify: true,
        targets: { chrome: 115 << 16 },
      }).code.toString();

      assert.match(
        minified,
        /translate:/,
        `${path} loses a translate: ${body.trim().slice(0, 80)}`,
      );
    }
  }
});
