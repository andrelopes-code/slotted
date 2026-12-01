import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

import Specificity from '@bramus/specificity';
import { transform } from 'lightningcss';

const source = new URL('.', import.meta.url).pathname;

/** The default targets of Vite 8, `baseline-widely-available`, as lightningcss encodes versions. */
const version = (major, minor = 0) => (major << 16) | (minor << 8);
const TARGETS = {
  chrome: version(111),
  edge: version(111),
  firefox: version(114),
  safari: version(16, 4),
  ios_saf: version(16, 4),
};

/**
 * A build that minifies with lightningcss wraps every selector list holding a
 * selector its targets lack (`:has()` before Firefox 121, `:dir()` before
 * Chrome 120) in `:is()`, and `:is()` takes the specificity of its most
 * specific member. A list whose members differ in specificity changed the
 * cascade: in a branch-guided table, the rule that reserves a root row's mark
 * lost to the rule that reserves the target size, and the text overlapped a
 * 36-pixel mark by six pixels. Such a list is written as one rule per
 * specificity.
 */
test('keeps every list a minifier wraps in :is() at one specificity', () => {
  const mixed = [];
  for (const family of families()) {
    for (const file of readdirSync(join(source, family)).filter((name) => name.endsWith('.css'))) {
      const code = readFileSync(join(source, family, file));
      const { code: minified } = transform({
        code,
        filename: file,
        minify: true,
        targets: TARGETS,
      });
      for (const list of wrappedLists(minified.toString())) {
        const levels = new Set(
          list.map((selector) => Specificity.calculate(selector)[0].toString()),
        );
        if (levels.size > 1) mixed.push(`${family}/${file}: ${[...levels].join(' ')} ${list[0]}`);
      }
    }
  }

  assert.deepEqual(mixed, []);
});

function families() {
  return readdirSync(source, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name);
}

/** The members of each rule whose whole selector is one `:is()`, split at its top-level commas. */
function wrappedLists(css) {
  const lists = [];
  for (const [, inner] of css.matchAll(/(?:^|[{};]):is\(([^{}]*?)\)\{/g)) {
    const members = [];
    let depth = 0;
    let member = '';
    for (const char of inner) {
      if (char === '(') depth += 1;
      if (char === ')') depth -= 1;
      if (char === ',' && depth === 0) {
        members.push(member);
        member = '';
      } else {
        member += char;
      }
    }

    members.push(member);
    if (members.length > 1) lists.push(members);
  }

  return lists;
}
