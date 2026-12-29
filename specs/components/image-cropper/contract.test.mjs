import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';

import { assertContractShape } from '../../contract.schema.mjs';

const contract = JSON.parse(await readFile(new URL('./contract.json', import.meta.url), 'utf8'));
const member = contract.members.imageCropper;

test('satisfies the shared contract schema', () => {
  assertContractShape(contract);
});

/** One value: a zoom held beside it could say something else than the crop does. */
test('holds the crop as one value in pixels of the picture', () => {
  assert.deepEqual(Object.keys(contract.stateModel), ['value']);
  assert.deepEqual(contract.value.fields, [
    'x',
    'y',
    'width',
    'height',
    'rotation',
    'flipX',
    'flipY',
  ]);
  assert.match(contract.value.space, /pixels of the picture/);
  assert.match(contract.value.derived, /zoom/);
});

test('reads the room of the frame from layout, and saves what the frame shows', () => {
  assert.match(contract.geometry.stage, /content box/);
  assert.match(contract.geometry.stage, /animated dialog/);
  assert.match(contract.fidelity, /the file holds what the frame shows/);
  assert.match(contract.motion, /goes on from what is drawn/);
});

test('answers every gesture with a key', () => {
  const keys = contract.keyboard.map((entry) => entry.key);
  for (const key of ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', '+', '-', '0']) {
    assert.ok(keys.includes(key), key);
  }
  assert.ok(keys.some((key) => /size handle/.test(key)));
  assert.match(contract.pattern, /patterns\/slider\/$/);
});

/** A picture is not text: its left edge is on the left in every language. */
test('keeps the axes of the picture in a right-to-left page', () => {
  assert.match(contract.direction.rtl, /from the left in both/);
});

test('never writes a canvas an engine refuses to draw', () => {
  assert.equal(contract.output.maximum, 4096 * 4096);
});

test('declares every part, and a word for every control', () => {
  for (const part of ['root', 'stage', 'viewport', 'picture', 'frame', 'handle', 'preview']) {
    assert.ok(member.parts.includes(part), part);
  }
  for (const word of ['position', 'zoom', 'straighten', 'rotateClockwise', 'reset', 'error']) {
    assert.ok(contract.messages.includes(word), word);
  }
});
