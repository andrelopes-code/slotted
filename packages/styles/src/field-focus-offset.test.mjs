import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

/**
 * A theme sets how a focused field draws its ring in two field tokens: the
 * shadow under it (`--slotted-control-shadow-focus-geometry`) and the outline's
 * distance from the frame (`--slotted-control-focus-ring-offset`). A rule that
 * paints the first and reads the page's ring offset for the second keeps the
 * outline off the frame whatever the theme says: the three range pickers drew
 * the default halo under a theme whose fields carry the ring on their edge.
 * The slider's thumb and the wizard's step are controls, not fields, and keep
 * their own ring.
 */
const ROOT = new URL('./', import.meta.url);
const NOT_FIELDS = new Set(['slider/slider.css', 'wizard/wizard.css']);

test("every field that paints the field's focus shadow reads the field's ring offset", () => {
  const files = readdirSync(ROOT, { recursive: true }).filter((path) => path.endsWith('.css'));
  const astray = [];

  for (const path of files) {
    if (NOT_FIELDS.has(path)) continue;

    const css = readFileSync(new URL(path, ROOT), 'utf8');
    for (const [, body] of css.matchAll(/\{([^{}]*)\}/g)) {
      const painted = body.includes('--slotted-control-shadow-focus-geometry');
      const offset = body.match(/outline-offset:[^;]*/)?.[0];
      if (painted && offset && !offset.includes('--slotted-control-focus-ring-offset')) {
        astray.push(`${path}: ${offset}`);
      }
    }
  }

  assert.deepEqual(astray, []);
});
