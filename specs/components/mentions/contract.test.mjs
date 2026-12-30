import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { assertContractShape } from '../../contract.schema.mjs';

const contract = JSON.parse(await readFile(new URL('./contract.json', import.meta.url), 'utf8'));
const { mentions } = contract.members;

test('satisfies the shared contract schema', () => {
  assertContractShape(contract);
});

test('names the identifier a consumer selects the family by', () => {
  assert.equal(contract.family, 'mentions');
  assert.equal(contract.ui, 'mentions');
});

/**
 * Ant Design's Mentions, react-mentions and GitHub's text-expander all keep
 * the native textarea. The family wraps the consumer's textarea — `Textarea`
 * or the prompt composer's input — so the control, its form value, undo and
 * spellcheck stay the platform's; contenteditable would give all four up.
 */
test('wraps a native textarea and draws the mentions on a layer over it', () => {
  assert.deepEqual(contract.composes, { input: ['textarea', 'prompt-composer'] });
  assert.deepEqual(mentions.parts, [
    'root',
    'highlight',
    'mark',
    'positioner',
    'content',
    'item',
    'avatar',
    'label',
    'description',
    'placeholder',
    'status',
  ]);
  assert.equal(contract.mentions.layer, 'textarea + mirror');
});

test('holds the text with its mentions serialized, owned by the family or by the consumer', () => {
  assert.equal(contract.stateModel.value.controlled, 'value');
  assert.equal(contract.stateModel.value.uncontrolled, 'defaultValue');
  assert.deepEqual(contract.stateModel.value.reasons, [
    'keyboard',
    'select',
    'remove',
    'programmatic',
  ]);
  assert.equal(contract.mentions.markup, '<trigger>[<label>](<id>)');
});

test('reads several triggers, each from its own source, synchronous or not', () => {
  assert.equal(contract.mentions.module, '@slotted/core/mentions');
  assert.match(contract.mentions.sources, /signal/);
  assert.match(contract.mentions.sources, /read again at the caret/);
  assert.match(contract.mentions.query, /at: start only as the first character/);
  assert.match(contract.mentions.select, /cancel\(\) writes nothing/);
  assert.ok(mentions.capabilities.includes('loading'));
});

/**
 * The APG combobox pattern, with one departure written beside it: the
 * textarea keeps its textbox role, because `role="combobox"` would drop the
 * multiline editing a screen reader announces.
 */
test('keeps focus on the textarea and points at the active row', () => {
  assert.deepEqual(
    contract.keyboard.map(({ key }) => key),
    ['ArrowDown', 'ArrowUp', 'Enter', 'Tab', 'Escape', 'Backspace'],
  );
  assert.deepEqual(contract.mentions.aria, [
    'aria-autocomplete',
    'aria-controls',
    'aria-activedescendant',
  ]);
});

test('says what it is doing in words of the catalog', () => {
  assert.deepEqual(contract.messages, [
    'suggestions',
    'loading',
    'empty',
    'error',
    'retry',
    'results',
  ]);
});

/** The loading-states rule: a fast answer draws nothing, a drawn wait does not blink. */
test('waits 200 ms before drawing a search and keeps a drawn wait for 400 ms', () => {
  assert.match(contract.mentions.wait, /200 ms/);
  assert.match(contract.mentions.wait, /400 ms/);
  assert.match(contract.mentions.error, /retry/);
});

test('declares one scenario per demonstration the reference page owes', () => {
  assert.deepEqual(contract.scenarios.mentions, [
    'playground',
    'comment',
    'triggers',
    'async',
    'empty',
    'prompt',
    'commands',
    'value',
    'long',
    'states',
    'rtl',
  ]);
});
