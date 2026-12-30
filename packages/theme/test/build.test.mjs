import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { buildTheme } from '../cli/build.mjs';
import { renderTheme } from '../dist/index.js';

const fixture = fileURLToPath(new URL('fixtures/cli/theme.mjs', import.meta.url));
const command = fileURLToPath(new URL('../cli/build-theme.mjs', import.meta.url));

test('writes the stylesheet, the resolved module and its declaration', async () => {
  const out = await mkdtemp(join(tmpdir(), 'slotted-theme-'));
  try {
    const { name } = await buildTheme(fixture, out);
    assert.equal(name, 'cli-fixture');
    const css = await readFile(join(out, 'cli-fixture.css'), 'utf8');
    assert.ok(css.includes('border-block-start-width: 0;'));
    assert.ok(css.includes('@layer slotted.theme-rules'));
    const built = (await import(join(out, 'cli-fixture.js'))).default;
    assert.equal(built.kind, 'slotted-theme');
    assert.ok(built.rules.every((rule) => typeof rule === 'string'));
    assert.match(
      await readFile(join(out, 'cli-fixture.d.ts'), 'utf8'),
      /declare const theme: Theme;/,
    );
  } finally {
    await rm(out, { recursive: true, force: true });
  }
});

test('the command writes to dist when no --out is given', async () => {
  const cwd = await mkdtemp(join(tmpdir(), 'slotted-theme-'));
  try {
    const { status, stderr } = spawnSync(process.execPath, [command, fixture], {
      cwd,
      encoding: 'utf8',
    });
    assert.deepEqual([status, stderr], [0, '']);
    assert.match(await readFile(join(cwd, 'dist/cli-fixture.css'), 'utf8'), /@layer/);
  } finally {
    await rm(cwd, { recursive: true, force: true });
  }
});

test('refuses a theme whose rules fail validation, naming the file, line and selector', async () => {
  const out = await mkdtemp(join(tmpdir(), 'slotted-theme-'));
  const module = fileURLToPath(new URL('fixtures/cli/bad.generated.mjs', import.meta.url));
  // Controller ruling: extendTheme's third argument carries `name`; `ThemeOverrides` has none.
  await writeFile(
    module,
    "import base from './theme.mjs';\nimport { extendTheme } from '@slotted/theme';\nexport default extendTheme(base, { rules: ['.x { color: red; }'] }, { name: 'bad' });\n",
  );
  try {
    await assert.rejects(
      buildTheme(module, out),
      // Location (file:line), the enclosing rule's selector, and the brief's own message text.
      /bad\.generated\.mjs#rules\[2\]:\d+ \.x: .*a class is not a public selector/,
    );
  } finally {
    await rm(module, { force: true });
    await rm(out, { recursive: true, force: true });
  }
});

test('carries the tokens of the product to the stylesheet, the module and the types', async () => {
  const out = await mkdtemp(join(tmpdir(), 'slotted-theme-'));
  const stage = (value) => `{ '--acme-stage-new': '${value}' }`;
  try {
    await withModule(
      'tokens',
      `{ tokens: { base: { '--acme-lane-gap': '12px' }, light: ${stage('red')}, dark: ${stage('lime')}, 'high-contrast': ${stage('blue')} },
         rules: ['[data-ui="card"] { gap: var(--acme-lane-gap); }'] }`,
      (module) => buildTheme(module, out),
    );
    const css = await readFile(join(out, 'tokens.css'), 'utf8');
    const built = (await import(join(out, 'tokens.js'))).default;

    for (const value of ['red', 'lime', 'blue'])
      assert.ok(css.includes(`--acme-stage-new: ${value};`), value);
    assert.equal(
      renderTheme(built),
      css,
      'applyTheme renders the published module to the same CSS',
    );
    assert.ok(
      (await readFile(join(out, 'tokens.d.ts'), 'utf8')).includes(
        "export type TokenName =\n  | '--acme-lane-gap'\n  | '--acme-stage-new';\n",
      ),
    );
  } finally {
    await rm(out, { recursive: true, force: true });
  }
});

test('refuses a rule that reads a name neither the theme nor its other rules declare', async () => {
  const out = await mkdtemp(join(tmpdir(), 'slotted-theme-'));
  try {
    await withModule(
      'undeclared',
      `{ rules: ['[data-ui="card"] { gap: var(--acme-gpa); }', '[data-ui="list"] { --acme-gap: 1px; }'] }`,
      (module) =>
        assert.rejects(
          buildTheme(module, out),
          /undeclared\.generated\.mjs#rules\[\d\]:1 .*var\(--acme-gpa\) is not a token of the theme; the nearest is --acme-gap/,
        ),
    );
  } finally {
    await rm(out, { recursive: true, force: true });
  }
});

/** Runs `use` on a theme module that extends the fixture, written beside it and removed after. */
async function withModule(name, overrides, use) {
  const module = fileURLToPath(new URL(`fixtures/cli/${name}.generated.mjs`, import.meta.url));
  await writeFile(
    module,
    `import base from './theme.mjs';\nimport { extendTheme } from '@slotted/theme';\nexport default extendTheme(base, ${overrides}, { name: '${name}' });\n`,
  );
  try {
    await use(module);
  } finally {
    await rm(module, { force: true });
  }
}
