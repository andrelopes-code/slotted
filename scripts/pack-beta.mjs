import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

/**
 * The beta channel is a directory of tarballs, one per package, that
 * `pnpm eval:agent-docs` installs by `file:` exactly as a consumer installs a
 * published version. A tarball carries only what `files` or
 * `publishConfig.directory` names, so a file that leaked out of `src` into the
 * tarball is visible here before a registry ever sees it.
 *
 * A package is published when its manifest declares a published surface —
 * `files` or `publishConfig.directory`. Tooling that declares neither, such as
 * the Storybook workbench, stays out without a list somebody has to maintain.
 */
export const REGISTRY_DIRECTORY = '.registry';

export function isPublishable(manifest) {
  return Array.isArray(manifest.files) || typeof manifest.publishConfig?.directory === 'string';
}

export function tarballName(manifest) {
  return `${manifest.name.replace('@', '').replace('/', '-')}-${manifest.version}.tgz`;
}

export function readPackageDirectories(root) {
  return readdirSync(root, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && entry.name !== 'node_modules')
    .flatMap((entry) => {
      const directory = join(root, entry.name);
      return existsSync(join(directory, 'package.json'))
        ? [directory]
        : readPackageDirectories(directory);
    });
}

function run(command, args, cwd) {
  execFileSync(command, args, { cwd, stdio: ['ignore', 'pipe', 'inherit'] });
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const repositoryRoot = fileURLToPath(new URL('..', import.meta.url));
  const registry = join(repositoryRoot, REGISTRY_DIRECTORY);

  const packages = readPackageDirectories(join(repositoryRoot, 'packages'))
    .map((directory) => ({
      directory,
      manifest: JSON.parse(readFileSync(join(directory, 'package.json'), 'utf8')),
    }))
    .filter(({ manifest }) => isPublishable(manifest));

  rmSync(registry, { recursive: true, force: true });
  mkdirSync(registry, { recursive: true });

  const index = {};
  for (const { directory, manifest } of packages) {
    run('pnpm', ['pack', '--pack-destination', registry], directory);
    index[manifest.name] = { version: manifest.version, tarball: tarballName(manifest) };
    console.log(
      `${manifest.name}@${manifest.version} → ${relative(repositoryRoot, join(registry, tarballName(manifest)))}`,
    );
  }

  writeFileSync(join(registry, 'index.json'), `${JSON.stringify(index, null, 2)}\n`);
}
