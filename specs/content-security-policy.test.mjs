import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import test from 'node:test';

const root = resolve(import.meta.dirname, '..');

/** What the page `foundations/security` says no component does. */
const REFUSED = [
  {
    name: 'a style attribute, which `style-src` without `unsafe-inline` refuses',
    pattern: /setAttribute\(\s*['"]style['"]|\sstyle="|host: \{ style:|^\s*style: '[a-z-]+: /m,
  },
  {
    name: 'a string of HTML, which `require-trusted-types-for` refuses',
    pattern:
      /\.(?:innerHTML|outerHTML|srcdoc)\s*=[^=]|\[(?:innerHTML|outerHTML|srcdoc)\]=|insertAdjacentHTML|dangerouslySetInnerHTML|document\.write/,
    /* The flags an application passes are SVG source. */
    allowed: [
      'packages/angular/phone-field/src/phone-field.html',
      'packages/react/src/phone-field/phone-field-flag.tsx',
    ],
  },
  {
    name: 'code from a string, which `script-src` without `unsafe-eval` refuses',
    pattern: /new Function\(|[^.\w]eval\(/,
  },
];

for (const { name, pattern, allowed = [] } of REFUSED) {
  test(`no shipped source writes ${name}`, () => {
    const found = shippedSources().filter((path) => pattern.test(code(path)));

    assert.deepEqual(found, allowed);
  });
}

function shippedSources() {
  const listed = execFileSync(
    'git',
    ['ls-files', '--cached', '--others', '--exclude-standard', '--', 'packages'],
    { cwd: root, encoding: 'utf8' },
  );

  return listed
    .split('\n')
    .filter((path) => /^packages\/(?:core|react|angular|theme)\/.*\.(?:ts|tsx|html)$/.test(path))
    .filter((path) => !/\.(?:test|spec|stories|docs)\.|[-.]demo|\/test\/|\/src\/test-/.test(path))
    .sort();
}

/** The file without its comments, where an example may name what the code never does. */
function code(path) {
  return readFileSync(resolve(root, path), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
}
