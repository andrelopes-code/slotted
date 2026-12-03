import { spawnSync } from 'node:child_process';
import { existsSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

import { changedFiles } from './changed-files.mjs';

/**
 * The tests of the development loop: those the changed files reach, one
 * package at a time. The whole suite is CI's (`.github/workflows/ci.yml`):
 * locally it does not finish in five minutes, and it takes more memory than a
 * machine shared with other work has free.
 *
 * - React: the tests of each changed family, unit and browser, and a changed
 *   test file at the root of `src`. Not `vitest related`: a family most
 *   others draw, such as `button`, reaches 272 of the 327 test files.
 * - Angular: the specs of each changed entry point, unit and browser.
 * - core and agent-docs: `vitest related`, inside the package.
 * - A docs example: the parity of its family.
 * - A light package: its whole `test`.
 *
 * What no rule below reaches is reported and left to CI.
 *
 *   node scripts/test-changed.mjs
 */
const WORKERS = 3;
const VITEST = ['--passWithNoTests', `--maxWorkers=${WORKERS}`];

/** Packages whose whole `test` takes seconds. */
const WHOLE = [
  ['packages/theme/', '@slotted/theme'],
  ['packages/themes/', '@slotted/themes'],
  ['packages/styles/', '@slotted/styles'],
  ['tools/harness/', '@slotted/harness'],
  ['tools/storybook-workbench/', '@slotted/storybook-workbench'],
  ['apps/storybook-react/', '@slotted/storybook-react'],
  ['apps/storybook-angular/', '@slotted/storybook-angular'],
];

if (import.meta.main) run(plan(changedFiles()));

/** Runs the steps one after another: one package's tests at a time bound the memory. */
function run(steps) {
  if (steps.length === 0) {
    console.log('test:changed: no changed file reaches a test');
    return;
  }

  const failed = [];
  for (const step of steps) {
    console.log(`\n▶ ${step.label}`);
    const started = performance.now();
    const { status } = spawnSync('pnpm', step.args, {
      stdio: 'inherit',
      env: { ...process.env, ...step.env },
    });
    const seconds = ((performance.now() - started) / 1000).toFixed(1);
    console.log(`${status === 0 ? '✓' : '✗'} ${step.label} (${seconds} s)`);
    if (status !== 0) failed.push(step.label);
  }

  if (failed.length > 0) {
    console.error(`\ntest:changed: failed: ${failed.join(', ')}`);
    process.exit(1);
  }
}

/** The steps that test `changed`, a list of paths from the repository root. */
export function plan(changed) {
  const steps = [];
  const reached = new Set();
  const take = (predicate) => {
    const taken = changed.filter(predicate);
    for (const file of taken) reached.add(file);

    return taken;
  };

  steps.push(
    ...react(take((file) => /^packages\/react\/src\/([^/]+\/|[^/]+\.test\.tsx?$)/.test(file))),
  );

  const core = take((file) => file.startsWith('packages/core/'));
  if (core.length > 0) steps.push(related('core', '@slotted/core', core));

  const agentDocs = take((file) => file.startsWith('tools/agent-docs/'));
  if (agentDocs.length > 0) steps.push(related('agent-docs', '@slotted/agent-docs', agentDocs));

  steps.push(...angular(take((file) => /^packages\/angular\/(?!src\/)[^/]+\/src\//.test(file))));
  steps.push(...parity(take((file) => /^apps\/docs\/examples\/[^/]+\/[^/]+\//.test(file))));

  for (const [directory, name] of WHOLE) {
    if (take((file) => file.startsWith(directory)).length > 0) {
      steps.push({ label: name, args: ['--filter', name, 'test'] });
    }
  }

  const left = changed.filter(
    (file) => !reached.has(file) && /^(packages|apps|tools)\//.test(file),
  );
  if (left.length > 0) {
    console.log(`test:changed: left to CI (no local rule): ${left.join(', ')}`);
  }

  return steps;
}

/** One run over the tests of the changed families; a filter is a path the test file contains. */
function react(changed) {
  const filters = [
    ...new Set(
      changed.map((file) => {
        const [, , , family, rest] = file.split('/');
        return rest === undefined ? `src/${family}` : `src/${family}/`;
      }),
    ),
  ].sort();
  if (filters.length === 0) return [];

  return [
    {
      label: `React: ${filters.join(', ')}`,
      args: ['--filter', '@slotted/react', 'exec', 'vitest', 'run', ...VITEST, ...filters],
    },
  ];
}

function related(label, name, changed) {
  return {
    label: `${label}: tests related to ${changed.length} file(s)`,
    args: [
      '--filter',
      name,
      'exec',
      'vitest',
      'related',
      '--run',
      ...VITEST,
      ...changed.map((file) => resolve(file)),
    ],
  };
}

/** One unit run and one browser run over the specs of the changed entry points. */
function angular(changed) {
  const entries = [...new Set(changed.map((file) => file.split('/')[2]))].sort();
  if (entries.length === 0) return [];

  const include = (pattern) => entries.map((entry) => `--include=${entry}/src/**/${pattern}`);
  const steps = [
    {
      label: `Angular unit: ${entries.join(', ')}`,
      args: [
        '--filter',
        '@slotted/angular',
        'exec',
        'ng',
        'test',
        'slotted-angular',
        '--watch=false',
        ...include('*.spec.ts'),
      ],
    },
  ];

  const browser = entries.filter((entry) =>
    readdirSync(`packages/angular/${entry}/src`, { recursive: true }).some((file) =>
      String(file).endsWith('.browser.spec.ts'),
    ),
  );
  if (browser.length > 0) {
    steps.push({
      label: `Angular browser: ${browser.join(', ')}`,
      args: [
        '--filter',
        '@slotted/angular',
        'exec',
        'ng',
        'run',
        'slotted-angular:test-browser',
        '--watch=false',
        ...browser.map((entry) => `--include=${entry}/src/**/*.browser.spec.ts`),
      ],
    });
  }

  return steps;
}

/** `example-parity.test.mjs` once per changed family, through its `PARITY_ONLY` prefix. */
function parity(changed) {
  const families = [...new Set(changed.map((file) => file.split('/')[4]))].sort();

  return families
    .filter((family) => existsSync(`apps/docs/examples/react/${family}`))
    .map((family) => ({
      label: `docs parity: ${family}`,
      args: ['--filter', '@slotted/docs', 'test:parity'],
      env: { PARITY_ONLY: `${family}/` },
    }));
}
