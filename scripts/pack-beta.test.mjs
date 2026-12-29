import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { isPublishable, readPackageDirectories, tarballName } from './pack-beta.mjs';

const repositoryRoot = fileURLToPath(new URL('..', import.meta.url));

function manifests() {
  return readPackageDirectories(join(repositoryRoot, 'packages')).map((directory) =>
    JSON.parse(readFileSync(join(directory, 'package.json'), 'utf8')),
  );
}

test('a package is published when it declares a published surface', () => {
  assert.equal(isPublishable({ files: ['dist'] }), true);
  assert.equal(isPublishable({ publishConfig: { directory: 'dist' } }), true);
  assert.equal(isPublishable({ publishConfig: { access: 'public' } }), false);
  assert.equal(isPublishable({}), false);
});

test('the tarball is named the way pnpm pack names it', () => {
  assert.equal(
    tarballName({ name: '@slotted/themes', version: '0.1.0-beta.3' }),
    'slotted-themes-0.1.0-beta.3.tgz',
  );
});

test('every consumer-facing package is published and the workbench is not', () => {
  const published = manifests()
    .filter(isPublishable)
    .map((manifest) => manifest.name)
    .sort();

  assert.deepEqual(published, [
    '@slotted/angular',
    '@slotted/core',
    '@slotted/react',
    '@slotted/styles',
    '@slotted/theme',
    '@slotted/themes',
  ]);
});

test('every published package carries the same beta version', () => {
  const versions = new Set(
    manifests()
      .filter(isPublishable)
      .map((m) => m.version),
  );
  assert.equal(versions.size, 1, `versions diverged: ${[...versions].join(', ')}`);
  assert.match([...versions][0], /^\d+\.\d+\.\d+-beta\.\d+$/);
});

/**
 * `pnpm pack` rewrites `workspace:*` only from inside a workspace project.
 * The Angular package publishes its `dist`, which is not one, so the rewrite
 * happens only when the pack is run from the source package with
 * `publishConfig.directory` naming the output.
 */
test('the Angular package publishes its ng-packagr output', () => {
  const angular = manifests().find((manifest) => manifest.name === '@slotted/angular');
  assert.equal(angular.publishConfig?.directory, 'dist');
});

/**
 * A binding imports `@slotted/core` and `@slotted/theme` and leaves both out
 * of its bundle, so the application installs one copy of each and the binding
 * names them as peers. A runtime `dependencies` entry would make the packed
 * manifest fetch them from a registry they are not published to.
 */
test('the bindings name the workspace packages they import as peers', () => {
  for (const name of ['@slotted/react', '@slotted/angular']) {
    const binding = manifests().find((manifest) => manifest.name === name);
    for (const peer of ['@slotted/core', '@slotted/theme']) {
      assert.equal(binding.peerDependencies?.[peer], 'workspace:*', `${name} › ${peer}`);
      assert.equal(binding.devDependencies?.[peer], 'workspace:*', `${name} › ${peer}`);
    }
    assert.deepEqual(
      Object.keys(binding.dependencies ?? {}).filter((dependency) =>
        dependency.startsWith('@slotted/'),
      ),
      [],
      name,
    );
  }
});

/**
 * An exact runtime dependency installs a second copy beside the one the
 * application already has, and holds a patched version back until the next
 * Slotted release. The lockfile pins what this repository tests.
 */
test('a published package declares its runtime dependencies as ranges', () => {
  const pinned = manifests()
    .filter(isPublishable)
    .flatMap(({ name, dependencies = {} }) =>
      Object.entries(dependencies)
        .filter(([, range]) => !range.startsWith('^'))
        .map(([dependency, range]) => `${name} › ${dependency} ${range}`),
    );

  assert.deepEqual(pinned, []);
});

test('a published package with a command names the Node.js it runs on', () => {
  const commands = manifests().filter((manifest) => isPublishable(manifest) && manifest.bin);

  assert.deepEqual(
    commands.map(({ name, engines }) => [name, engines?.node]),
    [
      ['@slotted/react', '>=22'],
      ['@slotted/theme', '>=22'],
    ],
  );
});
