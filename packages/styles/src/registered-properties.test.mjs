import assert from 'node:assert/strict';
import { globSync, readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';

const ROOT = import.meta.dirname;

/**
 * `@property` registers a name for the whole document, not for the sheet that
 * writes it. `list-item` registered `--_rule` as not inherited, and the
 * `--_rule` of a tab bar on the same page no longer reached its links: the bar
 * lost 9 of its 60 pixels. A sheet registers only names no other sheet writes.
 */
test('a private property registered by one sheet is used by no other', () => {
  const sheets = globSync('*/*.css', { cwd: ROOT }).map((file) => ({
    file,
    css: readFileSync(path.join(ROOT, file), 'utf8').replaceAll(/\/\*[\s\S]*?\*\//g, ''),
  }));
  const shared = sheets.flatMap(({ css, file }) =>
    [...css.matchAll(/@property\s+(--_[\w-]+)/g)].flatMap(([, name]) =>
      sheets
        .filter((other) => other.file !== file)
        .filter((other) => new RegExp(`${name}(?![\\w-])`).test(other.css))
        .map((other) => `${name} of ${file} is also in ${other.file}`),
    ),
  );

  assert.deepEqual(shared, []);
});
