import { execFile } from 'node:child_process';
import {
  cpSync,
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';

import { build } from 'vite';

/**
 * An optional peer is a library that only the application drawing one family
 * installs, so the root entry has to load, bundle and typecheck without it.
 * This project holds what the manifests install and no optional peer: Node
 * stops at a static import, a bundler at a named import inside a lazy chunk,
 * and the compiler at a declaration that names the library.
 */
const packages = fileURLToPath(new URL('..', import.meta.url));
const run = promisify(execFile);

const APPLICATION = `import { Button } from '@slotted/react';
import { createElement } from 'react';
import { createRoot } from 'react-dom/client';

createRoot(document.body).render(createElement(Button, null, 'Save'));
`;

const COMPILER_OPTIONS = {
  lib: ['esnext', 'dom', 'dom.iterable'],
  module: 'esnext',
  moduleResolution: 'bundler',
  noEmit: true,
  skipLibCheck: false,
  strict: true,
  target: 'esnext',
  types: [],
};

const project = realpathSync(mkdtempSync(join(tmpdir(), 'slotted-optional-peers-')));

try {
  for (const name of ['core', 'react', 'theme']) install(name);
  for (const name of ['@types/react', '@types/react-dom']) link(join(packages, 'react'), name);
  writeFileSync(join(project, 'main.ts'), APPLICATION);
  writeFileSync(
    join(project, 'tsconfig.json'),
    JSON.stringify({ compilerOptions: COMPILER_OPTIONS, files: ['main.ts'] }),
  );

  const checks = { Node: loads(), Vite: bundles(), TypeScript: typechecks() };
  const results = await Promise.allSettled(Object.values(checks));

  Object.keys(checks).forEach((name, index) => {
    const result = results[index];
    if (result.status === 'fulfilled') return;

    console.error(`${name} needs an optional peer to read the root entry of @slotted/react:`);
    console.error(result.reason.stdout || result.reason.message);
    process.exitCode = 1;
  });
} finally {
  rmSync(project, { force: true, recursive: true });
}

/** Copied, not linked: a link resolves to the workspace, where every peer is installed. */
function install(name) {
  const source = join(packages, name);
  const target = join(project, 'node_modules/@slotted', name);
  const docs = join(source, 'dist/docs');

  mkdirSync(target, { recursive: true });
  cpSync(join(source, 'package.json'), join(target, 'package.json'));
  cpSync(join(source, 'dist'), join(target, 'dist'), {
    filter: (path) => path !== docs,
    recursive: true,
  });

  const manifest = JSON.parse(readFileSync(join(source, 'package.json'), 'utf8'));
  const required = Object.keys(manifest.peerDependencies ?? {}).filter(
    (peer) => manifest.peerDependenciesMeta?.[peer]?.optional !== true,
  );
  for (const dependency of [...Object.keys(manifest.dependencies ?? {}), ...required]) {
    if (!dependency.startsWith('@slotted/')) link(source, dependency);
  }
}

function link(source, dependency) {
  const target = join(project, 'node_modules', dependency);
  if (existsSync(target)) return;

  mkdirSync(dirname(target), { recursive: true });
  symlinkSync(realpathSync(join(source, 'node_modules', dependency)), target);
}

function loads() {
  const script = "await import('@slotted/react')";

  return run(process.execPath, ['--input-type=module', '-e', script], { cwd: project });
}

function bundles() {
  return build({
    build: { rollupOptions: { input: join(project, 'main.ts') }, write: false },
    configFile: false,
    logLevel: 'silent',
    root: project,
  });
}

function typechecks() {
  const compiler = createRequire(import.meta.url).resolve('typescript/bin/tsc');

  return run(process.execPath, [compiler, '-p', project]);
}
