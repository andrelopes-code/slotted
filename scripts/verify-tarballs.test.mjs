import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import test from 'node:test';
import { gzipSync } from 'node:zlib';

import { tarballProblems, verifyTarball } from './verify-tarballs.mjs';

const source = {
  name: '@slotted/react',
  version: '0.1.0-beta.3',
  files: ['dist', 'cli', '!cli/**/*.test.mjs'],
  bin: { 'slotted-agent-docs': './dist/bin/slotted-agent-docs.mjs' },
  scripts: { build: 'vite build' },
  dependencies: { '@maskito/core': '^5.6.1' },
  peerDependencies: { '@slotted/core': 'workspace:*', react: '>=19.2.0 <20' },
};
const packed = {
  ...source,
  peerDependencies: { '@slotted/core': '0.1.0-beta.3', react: '>=19.2.0 <20' },
};
const files = new Map([
  ['package.json', ''],
  ['README.md', 'Read me'],
  ['LICENSE', 'MIT'],
  ['dist/index.js', 'export {};'],
  ['cli/run.mjs', 'run();'],
]);
const repository = new Map([
  ['README.md', 'Read me'],
  ['cli/run.mjs', 'run();'],
]);

function problems(manifest = {}, changed = []) {
  return tarballProblems({
    source,
    packed: { ...packed, ...manifest },
    files: new Map([...files, ...changed]),
    tracked: (path) => repository.get(path) ?? null,
    generated: ['dist'],
  });
}

test('accepts the package the repository describes', () => {
  assert.deepEqual(problems(), []);
});

test('refuses a manifest that states more than the repository does', () => {
  for (const [manifest, expected] of [
    [{ version: '9.0.0' }, /version is "9.0.0", not "0.1.0-beta.3"/],
    [{ scripts: { build: 'vite build', postinstall: 'node x.js' } }, /scripts adds postinstall/],
    [{ scripts: { build: 'node x.js' } }, /scripts build is "node x.js", not "vite build"/],
    [{ dependencies: { ...packed.dependencies, evil: '1.0.0' } }, /dependencies adds evil/],
    [{ dependencies: { '@maskito/core': 'npm:evil@1.0.0' } }, /dependencies @maskito\/core is/],
    [{ dependencies: {} }, /dependencies lacks @maskito\/core/],
    [{ optionalDependencies: { evil: '1.0.0' } }, /optionalDependencies adds evil/],
    [{ bundleDependencies: ['evil'] }, /bundleDependencies/],
    [{ bin: { npm: './dist/x.js' } }, /bin adds npm/],
    [
      { peerDependencies: { ...packed.peerDependencies, '@slotted/core': '^0.1.0' } },
      /@slotted\/core is "\^0.1.0", not "0.1.0-beta.3"/,
    ],
  ]) {
    assert.match(problems(manifest).join('\n'), expected);
  }
});

test('refuses a file the repository does not publish', () => {
  for (const [path, expected] of [
    ['binding.gyp', /binding.gyp is not published by the manifest/],
    ['node_modules/evil/index.js', /node_modules\/evil\/index.js is not published/],
    ['dist/node_modules/evil/index.js', /dist\/node_modules\/evil\/index.js is not published/],
    ['cli/added.mjs', /cli\/added.mjs is not in the repository/],
    ['cli/run.mjs', /cli\/run.mjs differs from the repository/],
  ]) {
    assert.match(problems({}, [[path, 'other']]).join('\n'), expected);
  }
});

test('reads a package published from its own output, which adds tslib', () => {
  const angular = { ...source, files: undefined, publishConfig: { directory: 'dist' } };
  const { scripts: _, ...built } = { ...packed, dependencies: { tslib: '^2.3.0' } };

  const found = tarballProblems({
    source: { ...angular, dependencies: undefined },
    packed: built,
    files: new Map([...files, ['fesm2022/index.mjs', ''], ['binding.gyp', '']]),
    tracked: (path) => repository.get(path) ?? null,
    generated: ['fesm2022', 'dist', 'cli'],
  });

  assert.deepEqual(found, ['binding.gyp is not published by the manifest']);
});

/* npm reads past an empty block, where `tar` stops: the last manifest is the one it installs. */
test('refuses a second manifest hidden after an empty block', () => {
  const directory = mkdtempSync(join(tmpdir(), 'slotted-verify-'));
  const manifest = { name: 'a', version: '1.0.0', files: ['dist'] };
  try {
    writeFileSync(join(directory, 'package.json'), JSON.stringify(manifest));
    const clean = archive(directory, manifest);
    const hostile = archive(directory, { ...manifest, scripts: { postinstall: 'node x.js' } });
    const tarball = join(directory, 'a.tgz');

    writeFileSync(tarball, gzipSync(clean));
    assert.deepEqual(verifyTarball(tarball, directory, directory), []);

    /* An archive of one small file is a header and a block; two empty blocks end it. */
    writeFileSync(tarball, gzipSync(Buffer.concat([clean.subarray(0, 1536), hostile])));
    assert.match(verifyTarball(tarball, directory, directory).join('\n'), /written twice/);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
});

function archive(directory, manifest) {
  mkdirSync(join(directory, 'package'), { recursive: true });
  writeFileSync(join(directory, 'package/package.json'), JSON.stringify(manifest));
  const path = join(directory, 'a.tar');
  execFileSync('tar', ['--format=ustar', '-cf', path, '-C', directory, 'package/package.json']);

  return readFileSync(path);
}
