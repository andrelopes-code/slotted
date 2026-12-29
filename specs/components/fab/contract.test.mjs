import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { assertContractShape } from '../../contract.schema.mjs';

const contract = JSON.parse(await readFile(new URL('./contract.json', import.meta.url), 'utf8'));
const { fab } = contract.members;

test('satisfies the shared contract schema', () => {
  assertContractShape(contract);
});

test('names the identifier a consumer selects the family by', () => {
  assert.equal(contract.family, 'fab');
  assert.equal(contract.ui, 'fab');
  assert.equal(contract.catalog.group, 'Actions');
});

/** The name is written once: seen while there is room, read and shown in the hint when there is none. */
test('takes its name from the label, whether the label is seen or not', () => {
  assert.match(contract.name.source, /label/);
  assert.match(contract.name.folded, /tooltip/);
  assert.match(contract.name.missing, /development/);
});

test('follows the menu button pattern, and closes for every reason a menu does', () => {
  const keys = contract.keyboard.map((entry) => entry.key);

  assert.match(contract.pattern, /menu-button/);
  for (const key of ['Enter', 'Space', 'ArrowDown', 'ArrowUp', 'Home', 'End', 'Escape', 'Tab']) {
    assert.ok(
      keys.some((entry) => entry.includes(key)),
      key,
    );
  }
  assert.deepEqual(contract.stateModel.open.reasons, [
    'pointer',
    'keyboard',
    'select',
    'escape',
    'outsidePress',
    'back',
    'blur',
    'programmatic',
  ]);
});

/** WCAG 2.5.7: a drag is never the only way to move it. */
test('moves among six places, by a drag, by the arrow keys and by the application', () => {
  assert.deepEqual(contract.stateModel.layout.reasons, ['pointer', 'keyboard']);
  assert.equal(contract.movable.places.length, 6);
  assert.match(contract.movable.alternative, /2\.5\.7/);
});

test('declares the axes, and defaults that need no script', () => {
  assert.deepEqual(contract.axes, {
    size: ['sm', 'md', 'lg'],
    tone: ['accent', 'secondary', 'surface'],
    shape: ['full', 'rounded'],
    placement: [
      'top-start',
      'top-center',
      'top-end',
      'center-start',
      'center-center',
      'center-end',
      'bottom-start',
      'bottom-center',
      'bottom-end',
    ],
    position: ['fixed', 'sticky'],
    extended: ['auto', true, false],
    hideOnScroll: [false, true],
  });
  assert.deepEqual(fab.defaults, {
    size: 'md',
    tone: 'accent',
    shape: 'full',
    placement: 'bottom-end',
    position: 'fixed',
    extended: 'auto',
    hideOnScroll: false,
  });
  assert.deepEqual(contract.provides.fabDefaults, [...Object.keys(contract.axes), 'haptics']);
});

/** A button that grows and shrinks under the finger reads as a toy, and blurs its own mark. */
test('moves by position, opacity and measure, and never by scale', () => {
  assert.match(contract.motion.rule, /no scale/);
  assert.equal(contract.motion.stagger.enter, 35);
  assert.equal(contract.motion.stagger.exit, 20);
});

test('publishes the room it takes, and stands above what stands at the foot', () => {
  assert.ok('--slotted-fab-clearance' in contract.published);
  assert.deepEqual(Object.keys(contract.avoids), ['tab-bar', 'toast', 'keyboard']);
});

test('declines what another family or two lines of the application answer', () => {
  for (const [name, entry] of Object.entries(contract.declined)) {
    assert.ok(entry.reason.length > 40, name);
  }
});

test('declares the scenarios the Lab and both reference pages demonstrate', () => {
  assert.deepEqual(contract.scenarios.fab, [
    'basic',
    'tasks',
    'actions',
    'directions',
    'hide-on-scroll',
    'visible',
    'swap',
    'progress',
    'loading',
    'badge',
    'shortcut',
    'movable',
    'back-to-top',
    'group',
    'toast',
    'clearance',
    'pane',
    'placements',
    'sizes',
    'tones',
    'shapes',
    'states',
    'links',
    'controlled',
    'custom',
    'defaults',
  ]);
});
