import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { assertContractShape } from '../../contract.schema.mjs';

const contract = JSON.parse(await readFile(new URL('./contract.json', import.meta.url), 'utf8'));
const member = contract.members.sessionTimeout;

test('satisfies the shared contract schema', () => {
  assertContractShape(contract);
});

test('names the identifier a consumer selects the family by', () => {
  assert.equal(contract.family, 'session-timeout');
  assert.equal(contract.ui, 'session-timeout');
});

/**
 * The dialog is the dialog family's; the family's own element is the block in
 * its body: a dial of sixty second-ticks around the digits, and the line for a
 * failed renewal.
 */
test('draws its dial and its error inside an alert dialog', () => {
  assert.equal(member.nativeElement, 'div');
  assert.deepEqual(member.parts, ['root', 'dial', 'caption', 'error']);
});

/**
 * The default look is one composition of the parts: an application leaves it
 * by composing the parts, or the session alone, in its own alert dialog.
 */
test('demonstrates a composition of its own', () => {
  assert.ok(contract.scenarios.sessionTimeout.includes('custom'));
});

/** WCAG 2.2.1 asks for at least 20 seconds to answer; a minute is the default. */
test('warns a minute ahead by default', () => {
  assert.equal(member.defaults.warningDuration, 60000);
});

/** Two applications of one origin on one channel end each other's sessions. */
test('has the application name the channel its tabs share', () => {
  assert.ok(member.required.includes('channel'));
  assert.equal(member.defaults.channel, undefined);
});

/** While the application renews the session, the countdown is marked loading. */
test('marks the renewal in progress', () => {
  assert.deepEqual(member.states, ['default', 'loading']);
  assert.equal(contract.stateAttributes.loading, 'data-loading');
});

test('writes its words from the catalog', () => {
  assert.deepEqual(contract.messages, [
    'title',
    'description',
    'timeLeft',
    'remaining',
    'stay',
    'signOut',
    'extendFailed',
    'announcement',
  ]);
});
