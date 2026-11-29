import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

/**
 * A single-line `input` centers its line box, and each face puts its capitals
 * at a different height in that box: a face with a tall ascent drew a field's
 * value 2.5px below the middle at `md`, one with a deep descent 3.5px above
 * it. `text-box` does not reach the line inside an `input`, so a family that
 * draws one in a frame places it by its baseline: an empty `::before` ends
 * half the capitals below the middle, and the input shares its baseline. The
 * cases are measured in `packages/react/src/test/centered-text.browser.test.tsx`.
 */
const BASELINED = [
  'combobox',
  'command-palette',
  'currency-field',
  'entity-picker',
  'multi-select',
  'number-field',
  'tags-input',
  'text-field',
];

/** Families that style an `[data-part-input]` and do not draw one line of text in a frame. */
const EXEMPT = new Map([
  ['otp-input', 'one character per cell, drawn by the cells rather than by the input'],
  ['prompt-composer', 'a `textarea`: its first line starts at the top'],
  ['rating', 'radio inputs under the symbols, never drawn'],
  ['slider', 'a range input, never text'],
  ['upload', 'a file input, never drawn'],
  [
    'data-grid',
    'its editors and filters are `text-field` and `number-field`, placed by their own sheets',
  ],
]);

const sheets = readdirSync(new URL('.', import.meta.url), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .flatMap((entry) => {
    try {
      const css = readFileSync(
        new URL(`./${entry.name}/${entry.name}.css`, import.meta.url),
        'utf8',
      );

      return [
        { family: entry.name, sheet: css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ') },
      ];
    } catch {
      return [];
    }
  });

test('places by its baseline every input a family draws in a frame', () => {
  const inputs = sheets.filter(({ sheet }) => sheet.includes('[data-part-input]'));
  for (const { family } of inputs) {
    assert.ok(
      BASELINED.includes(family) || EXEMPT.has(family),
      `${family} styles an input: place it by its baseline, or say why not in EXEMPT`,
    );
  }
});

test('states the baseline half the capitals below the middle, and aligns the input to it', () => {
  for (const family of BASELINED) {
    const { sheet } = sheets.find((entry) => entry.family === family);
    /* The match stops at the last rule's closing brace and the block's: the first is given back. */
    const block = `${sheet.match(/@supports \(block-size: 1cap\) \{(.*?)\} \}/)?.[1] ?? ''} }`;
    assert.ok(block.length > 2, `${family}: no @supports (block-size: 1cap) block`);

    const probe = block.match(/::before \{([^}]*)\}/)?.[1] ?? '';
    assert.match(probe, /align-self: baseline/, `${family}: the probe is not baseline-aligned`);
    assert.match(
      probe,
      /\/ 2 \+ 0\.5cap ?\)/,
      `${family}: the probe does not end half the capitals down`,
    );
    assert.match(
      probe,
      /min-block-size: calc\(50% \+ 0\.5cap\)/,
      `${family}: a stretched frame is not followed`,
    );

    const input = block.match(/\[data-part-input\] \{([^}]*)\}/)?.[1] ?? '';
    assert.match(input, /align-self: baseline/, `${family}: the input is not baseline-aligned`);
    assert.match(
      input,
      /margin-block: calc\(-1 \* /,
      `${family}: the input's height stays in the row`,
    );
  }
});
