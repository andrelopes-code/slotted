import assert from 'node:assert/strict';
import { test } from 'node:test';

import { plan } from './test-changed.mjs';

test('a React family runs its own tests, not every test that imports it', () => {
  const steps = plan(['packages/react/src/button/button.constants.ts']);

  assert.deepEqual(
    steps.map((step) => step.args.slice(-1)),
    [['src/button/']],
  );
});

test('a test file at the root of React src runs alone', () => {
  const [step] = plan(['packages/react/src/sheet-grip.browser.test.tsx']);

  assert.equal(step.args.at(-1), 'src/sheet-grip.browser.test.tsx');
});

test('an Angular entry point runs its unit specs, and its browser specs when it has some', () => {
  const labels = plan([
    'packages/angular/button/src/button.ts',
    'packages/angular/drawer/src/drawer.ts',
  ]).map((step) => step.label);

  assert.deepEqual(labels, ['Angular unit: button, drawer', 'Angular browser: drawer']);
});

test('a docs example runs the parity of its family', () => {
  const [step] = plan(['apps/docs/examples/angular/button/basic.ts']);

  assert.equal(step.env.PARITY_ONLY, 'button/');
});

test('a file no rule reaches yields no step', () => {
  assert.deepEqual(plan(['packages/angular/src/test-setup.ts', 'README.md']), []);
});
