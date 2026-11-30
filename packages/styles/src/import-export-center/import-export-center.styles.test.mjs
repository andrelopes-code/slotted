import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

/**
 * The fragment as its regular expressions read it: the selector keys the
 * stylesheet matches are left out, and every tag stands on one line, as it did
 * before the formatter wrapped the tags the keys made long.
 */
function withoutSelectorKeys(markup) {
  return markup
    .replace(/\s+data-(?:part|ui)-[a-z0-9-]+=""/g, '')
    .replace(/<[^<>]+>/g, (tag) => tag.replace(/\s+/g, ' ').replace(/ (\/?>)$/, '$1'));
}

const contract = JSON.parse(
  readFileSync(
    new URL('../../../../specs/components/import-export-center/contract.json', import.meta.url),
    'utf8',
  ),
);
const css = readFileSync(new URL('./import-export-center.css', import.meta.url), 'utf8');
const fragment = withoutSelectorKeys(
  readFileSync(new URL('./import-export-center.harness.html', import.meta.url), 'utf8'),
);
const normalized = css
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\s*([{};,:>])\s*/g, '$1')
  .replace(/\(\s+/g, '(')
  .replace(/\s+\)/g, ')');

const ui = `[data-ui-${contract.ui.toLowerCase()}]`;
const member = contract.members.importExportCenter;

/** Every declaration of every rule whose selector list names the selector. */
function declarations(selector) {
  return normalized
    .split('}')
    .map((block) => block.split('{').slice(-2))
    .filter(([selectors]) => (selectors?.split(',') ?? []).includes(selector))
    .map(([, body]) => body)
    .join(';');
}

test('exercises every declared part in the fragment', () => {
  for (const part of member.parts) {
    assert.ok(fragment.includes(`data-part="${part}"`), `no scene renders ${part}`);
  }
});

/* The status line has no mark: the word in the outcome's tone says it. */
test('draws no mark beside the status', () => {
  assert.doesNotMatch(normalized, /data-part-mark/);
  assert.doesNotMatch(fragment, /data-part="mark"/);
});

/**
 * A separator dot is centerd on the middle of the x-height, measured from the
 * baseline with `vertical-align`, not from the line box: anchored to the line
 * box it sat 1.4 pixels below the lowercase letters. Its two inline margins add
 * up to minus its own width, so the words beside it do not move.
 */
test('centers the separator dot on the middle of the x-height, and moves no word', () => {
  const dot = declarations(`${ui} [data-part-meta]>* + *::before`);
  assert.match(dot, /display:inline-block/);
  assert.match(dot, /vertical-align:calc\(0\.5ex - var\(--_separator\) \/ 2\)/);
  assert.match(
    dot,
    /margin-inline-start:calc\(\(var\(--_separator-gap\) \+ var\(--_separator\)\) \/ -2\)/,
  );
  assert.match(
    dot,
    /margin-inline-end:calc\(\(var\(--_separator-gap\) - var\(--_separator\)\) \/ 2\)/,
  );
});

/** The family holds no animation of its own. */
test('animates nothing of its own', () => {
  assert.doesNotMatch(normalized, /@keyframes/);
  assert.doesNotMatch(normalized, /animation:/);
});

/**
 * The stage is one line that ends in an ellipsis, and an item of a secondary
 * line wraps whole or truncates. Each clips with a margin the width of the
 * gap, so the separator it hangs there is still painted.
 */
test('truncates the stage and the items of a secondary line instead of splitting them', () => {
  for (const selector of [
    `${ui} [data-part-status-label]>[data-part-stage]`,
    `${ui} [data-part-meta]>*`,
  ]) {
    const rules = declarations(selector);
    assert.match(rules, /white-space:nowrap/, selector);
    assert.match(rules, /text-overflow:ellipsis/, selector);
    assert.match(rules, /overflow:clip/, selector);
    assert.match(rules, /overflow-clip-margin:var\(--_separator-gap\)/, selector);
  }
});

/** The Disclosure toggle keeps its words; aria-expanded says which state it is in. */
test('keeps the toggle words the same while the details are shown', () => {
  const labels = [
    ...fragment.matchAll(/aria-expanded="(true|false)"[\s\S]*?data-part="label">([^<]+)</g),
  ];
  assert.ok(labels.length > 0);
  for (const [, , label] of labels) assert.equal(label, 'Detalhes');
});
