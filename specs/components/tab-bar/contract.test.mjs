import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { assertContractShape } from '../../contract.schema.mjs';

const contract = JSON.parse(await readFile(new URL('./contract.json', import.meta.url), 'utf8'));
const { tabBar } = contract.members;

test('satisfies the shared contract schema', () => {
  assertContractShape(contract);
});

test('names the identifier a consumer selects the family by', () => {
  assert.equal(contract.family, 'tab-bar');
  assert.equal(contract.ui, 'tab-bar');
  assert.equal(contract.catalog.group, 'Navigation');
});

/** Links in a landmark, and never a tablist: a tab controls a panel of the same page. */
test('is a named navigation landmark with a list of links', () => {
  assert.equal(contract.element.root, 'nav');
  assert.equal(contract.element.list, 'ul');
  assert.equal(contract.element.item, 'li');
  assert.match(contract.element.link, /^a \| button/);
  assert.match(contract.element.reason, /tablist/);
  assert.deepEqual(contract.messages, ['more', 'navigation']);
});

test('marks the current destination with aria-current, the router first', () => {
  assert.equal(contract.current.aria, 'aria-current');
  assert.equal(contract.current.value, 'page');
  assert.deepEqual(contract.current.precedence, ['item', 'value']);
});

test('holds one current destination and one open state for the sheet', () => {
  assert.deepEqual(contract.stateModel.current.reasons, ['pointer', 'keyboard', 'programmatic']);
  assert.equal(contract.stateModel.open.controlled, 'open');
  assert.ok(contract.stateModel.open.reasons.includes('select'));
});

/** The sheet is portalled: what is written on the bar stops at the bar. */
test('gives the sheet a class of its own in both bindings', () => {
  assert.match(contract.more.panel, /panelProps/);
  assert.match(contract.more.panel, /panelClass/);
});

test('keeps every destination in the tab sequence, with no arrow keys', () => {
  const keys = contract.keyboard.map((entry) => entry.key);

  assert.deepEqual(keys, ['Tab', 'Shift+Tab', 'Enter', 'Space', 'Escape']);
});

test('declares the axes, and defaults that need no script', () => {
  assert.deepEqual(contract.axes, {
    size: ['sm', 'md', 'lg'],
    variant: ['band', 'floating'],
    position: ['sticky', 'fixed', 'static'],
    material: [false, true],
    hideOnScroll: [false, true],
  });
  assert.deepEqual(tabBar.defaults, {
    size: 'md',
    variant: 'band',
    position: 'sticky',
    material: false,
    hideOnScroll: false,
  });
  assert.deepEqual(contract.provides.tabBarDefaults, Object.keys(contract.axes));
});

test('publishes the height it covers, and never slides past the end of the content', () => {
  assert.ok('--slotted-tab-bar-block-size' in contract.published);
  assert.match(contract.hideOnScroll.end, /end of the content/);
  assert.match(contract.keyboardOpen.rule, /display: none/);
});

test('draws the destinations past the bar as rows of a sheet', () => {
  assert.deepEqual(contract.composes, ['badge', 'drawer', 'icon']);
  assert.match(contract.more.reason, /server/);
  for (const part of ['item', 'link', 'icon', 'label', 'badge', 'more', 'more-list']) {
    assert.ok(tabBar.parts.includes(part), part);
  }
});

test('declines what another family or two lines of the application answer', () => {
  for (const [name, entry] of Object.entries(contract.declined)) {
    assert.ok(entry.reason.length > 40, name);
  }
  assert.deepEqual(Object.keys(contract.declined), [
    'labelBehavior',
    'centerAction',
    'automaticOverflow',
    'skeleton',
    'accessory',
    'searchTab',
    'reselect',
  ]);
});

test('declares the scenarios the Lab and both reference pages demonstrate', () => {
  assert.deepEqual(contract.scenarios.tabBar, [
    'basic',
    'more',
    'badges',
    'keyboard',
    'hide-on-scroll',
    'floating',
    'sizes',
    'icons',
    'wide',
    'shell',
    'routed',
    'states',
    'custom',
    'defaults',
  ]);
});
