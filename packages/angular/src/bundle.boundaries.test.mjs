import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

const packageRoot = new URL('..', import.meta.url);

/**
 * One entry point may depend on another — a control that injects the family
 * beside it. It must do so by the published path, `@slotted/angular/<name>`,
 * and never by a relative path into the other entry point's source.
 *
 * ng-packagr refuses the relative form outright, and the refusal is the useful
 * kind: were it to succeed, each entry point would compile its own copy of the
 * class, and two copies of a class are two injection tokens. `inject()`
 * would find nothing, in a build reporting no error. This test states the
 * property that failure would break, against the artifacts rather than the
 * source.
 */
function entryPoints() {
  return readdirSync(new URL('.', packageRoot), { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !['dist', 'node_modules', 'src'].includes(entry.name))
    .filter((entry) => existsSync(new URL(`${entry.name}/ng-package.json`, packageRoot)))
    .map((entry) => ({
      name: entry.name,
      source: readFileSync(
        new URL(`dist/fesm2022/slotted-angular-${entry.name}.mjs`, packageRoot),
        'utf8',
      ),
    }));
}

const exportedClasses = (source) =>
  [...source.matchAll(/^export \{([^}]*)\};?$/gm)]
    .flatMap(([, names]) => names.split(','))
    .map((name) =>
      name
        .trim()
        .split(/\s+as\s+/)
        .pop(),
    )
    .filter((name) => /^Sl[A-Z]/.test(name ?? ''));

const declaredClasses = (source) =>
  [...source.matchAll(/^var (Sl\w*) = class\b/gm)].map(([, name]) => name);

test('finds every published entry point', () => {
  assert.ok(entryPoints().length >= 4);
});

test('never compiles a second copy of another entry point’s class', () => {
  const points = entryPoints();
  const owner = new Map();
  for (const { name, source } of points) {
    for (const exported of exportedClasses(source)) owner.set(exported, name);
  }

  assert.ok(
    points.some(({ source }) => declaredClasses(source).length > 0),
    'the packager writes a class in a form `declaredClasses` does not read',
  );

  const violations = [];
  for (const { name, source } of points) {
    for (const declared of declaredClasses(source)) {
      const home = owner.get(declared);
      if (home !== undefined && home !== name) {
        violations.push(`${name} declares ${declared}, which belongs to ${home}`);
      }
    }
  }

  assert.deepEqual(
    violations,
    [],
    `Two copies of a class are two injection tokens:\n  ${violations.join('\n  ')}`,
  );
});

test('reaches another entry point by its published path', () => {
  const crossing = entryPoints().filter(({ source }) => source.includes('from "@slotted/angular/'));
  assert.ok(
    crossing.length > 0,
    'Input injects the Field; if nothing crosses an entry point any more, delete this test',
  );

  for (const { name, source } of entryPoints()) {
    assert.ok(
      !/from "\.\.\/[^"]*\/src\//.test(source),
      `${name} reaches into another entry point's source`,
    );
  }
});

/**
 * The consumer's package manager installs what the published manifest names and
 * nothing else. A package that only the workspace installs resolves here and is
 * missing there: a bundler stops at the import, and the compiler at a
 * declaration that names it unless `skipLibCheck` hides it.
 */
test('imports only packages the published manifest installs', () => {
  const manifest = JSON.parse(readFileSync(new URL('dist/package.json', packageRoot), 'utf8'));
  const installed = new Set([
    manifest.name,
    ...Object.keys(manifest.dependencies ?? {}),
    ...Object.keys(manifest.peerDependencies ?? {}),
  ]);

  const undeclared = ['fesm2022', 'types'].flatMap((directory) =>
    readdirSync(new URL(`dist/${directory}`, packageRoot))
      .filter((file) => /\.(?:mjs|d\.ts)$/.test(file))
      .flatMap((file) =>
        importedPackages(readFileSync(new URL(`dist/${directory}/${file}`, packageRoot), 'utf8'))
          .filter((name) => !installed.has(name))
          .map((name) => `${directory}/${file}: ${name}`),
      ),
  );

  assert.deepEqual(undeclared, []);
});

const importedPackages = (source) =>
  [
    ...source.matchAll(/^\s*import\s+['"]([^'"]+)['"]/gm),
    ...source.matchAll(/^\s*(?:import|export|\})[^'"\n]*\bfrom\s+['"]([^'"]+)['"]/gm),
    ...source.matchAll(/\bimport\(\s*['"]([^'"]+)['"]\s*\)/g),
  ]
    .map(([, specifier]) => specifier)
    .filter((specifier) => !specifier.startsWith('.'))
    .map((specifier) =>
      specifier
        .split('/')
        .slice(0, specifier.startsWith('@') ? 2 : 1)
        .join('/'),
    );
