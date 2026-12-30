import { execFileSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

/**
 * What a tarball states, held against the repository before npm receives it.
 * The job that packs runs the code of every build dependency, and the job that
 * publishes signs what that one hands over: a script npm would run on install,
 * a dependency nobody declared or a file nobody wrote stops here. The compiled
 * code itself has no source to be compared with, and is not read.
 */

/** Where the build writes, for a package published from its own output and for the others. */
const OUTPUT_DIRECTORIES = ['docs', 'fesm2022', 'types'];
const BUILD_DIRECTORIES = ['dist'];

const DEPENDENCY_FIELDS = ['dependencies', 'peerDependencies', 'optionalDependencies'];
const ALWAYS_PUBLISHED = new Set(['package.json', 'README.md', 'LICENSE']);
const RANGE = /^[\d.^~<>=|* xX-]+(?:-[\w.]+)?[\d.^~<>=|* xX-]*$/;

/** Every reason one tarball of `directory` is not the package the repository describes. */
export function verifyTarball(tarball, directory, repositoryRoot) {
  const source = JSON.parse(readFileSync(join(directory, 'package.json'), 'utf8'));
  const { files, problems } = readTarball(tarball);
  const manifest = files.get('package.json');
  if (manifest === undefined) return [...problems, 'package.json is missing'];

  return [
    ...problems,
    ...tarballProblems({
      source,
      packed: JSON.parse(manifest.toString('utf8')),
      files,
      generated: isOutput(source) ? OUTPUT_DIRECTORIES : BUILD_DIRECTORIES,
      tracked(path) {
        const own = join(directory, path);
        if (existsSync(own)) return readFileSync(own);
        return path === 'LICENSE' ? readFileSync(join(repositoryRoot, path)) : null;
      },
    }),
  ];
}

export function tarballProblems({ source, packed, files, tracked, generated }) {
  return [
    ...manifestProblems(source, packed),
    ...[...files].flatMap(([path, content]) =>
      fileProblem(source, path, content, tracked, generated),
    ),
  ];
}

function manifestProblems(source, packed) {
  const problems = [];
  for (const field of ['name', 'version']) {
    if (packed[field] !== source[field]) {
      problems.push(`${field} is ${quoted(packed[field])}, not ${quoted(source[field])}`);
    }
  }
  for (const field of ['bundleDependencies', 'bundledDependencies']) {
    if (packed[field] !== undefined) problems.push(`the manifest carries ${field}`);
  }
  for (const field of ['scripts', 'bin']) {
    problems.push(...entryProblems(field, source[field], packed[field], (value) => value));
  }

  for (const field of DEPENDENCY_FIELDS) {
    const declared = { ...source[field] };
    /* ng-packagr writes the runtime of the compiled output. */
    if (field === 'dependencies' && isOutput(source)) declared.tslib ??= 'catalog:';
    const expected = (value) => (value.startsWith('workspace:') ? source.version : value);
    problems.push(...entryProblems(field, declared, packed[field], expected));
    for (const name of Object.keys(source[field] ?? {})) {
      if (packed[field]?.[name] === undefined) problems.push(`${field} lacks ${name}`);
    }
  }

  return problems;
}

function entryProblems(field, declared = {}, packed = {}, expected) {
  return Object.entries(packed).flatMap(([name, value]) => {
    if (declared[name] === undefined) return [`${field} adds ${name}: ${quoted(value)}`];

    const wanted = expected(declared[name]);
    const isWanted = wanted.startsWith('catalog:') ? RANGE.test(value) : value === wanted;
    return isWanted ? [] : [`${field} ${name} is ${quoted(value)}, not ${quoted(wanted)}`];
  });
}

function fileProblem(source, path, content, tracked, generated) {
  const isUnder = (entry) => path === entry || path.startsWith(`${entry}/`);
  const published = isOutput(source)
    ? generated
    : source.files.filter((entry) => !entry.startsWith('!'));
  const isPublished = ALWAYS_PUBLISHED.has(path) || published.some(isUnder);
  if (!isPublished || path.split('/').includes('node_modules')) {
    return [`${path} is not published by the manifest`];
  }
  if (path === 'package.json' || generated.some(isUnder)) return [];

  const own = tracked(path);
  if (own === null) return ALWAYS_PUBLISHED.has(path) ? [] : [`${path} is not in the repository`];
  return Buffer.from(own).equals(Buffer.from(content))
    ? []
    : [`${path} differs from the repository`];
}

/** Whether the package is published from its build's output, as ng-packagr writes it. */
function isOutput(source) {
  return source.publishConfig?.directory !== undefined;
}

function quoted(value) {
  return JSON.stringify(value) ?? 'missing';
}

/** The files of a tarball by their path in the package, past an empty block, as npm reads it. */
function readTarball(tarball) {
  const list = (flags) =>
    execFileSync('tar', [flags, tarball], { encoding: 'utf8', maxBuffer: 2 ** 26 })
      .split('\n')
      .filter(Boolean);
  const paths = list('-tizf');
  const problems = [
    ...list('-tvizf')
      .filter((line) => !line.startsWith('-'))
      .map((line) => `an entry is not a file: ${line}`),
    ...paths
      .filter((path, index) => paths.indexOf(path) !== index)
      .map((path) => `${path} is written twice`),
    ...paths
      .filter((path) => !path.startsWith('package/') || path.split('/').includes('..'))
      .map((path) => `${path} is outside the package`),
  ];
  /* Nothing is extracted from an archive that could write outside its directory. */
  if (problems.length > 0) return { files: new Map(), problems };

  const directory = mkdtempSync(join(tmpdir(), 'slotted-tarball-'));
  try {
    execFileSync('tar', ['-xizf', tarball, '-C', directory]);
    const files = paths.map((path) => [
      path.slice('package/'.length),
      readFileSync(join(directory, path)),
    ]);
    return { files: new Map(files), problems };
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}
