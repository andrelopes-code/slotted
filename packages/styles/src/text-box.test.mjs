import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

/**
 * A label beside a mark is trimmed to its capitals so that what a row centers
 * is the capitals, whatever room the face keeps above them and below the
 * baseline. The trim takes the line's half-leading away, so every rule that
 * trims gives it back as padding, and the box keeps the height of its line:
 * the mark lifted onto the first line, the target a link offers and the clip
 * of a truncated label all read that height.
 */
const TRIM = 'text-box:trim-both cap alphabetic';
/** What the box is to stay as tall as: its line, or the control it stands in for. */
const GIVEN_BACK =
  /padding-block(-start|-end)?:calc\([^;]*- 1cap\) \/ 2 ?\)|padding-block-start:calc\(round\(nearest, \(1lh \+ 1cap\) \/ 2, 1px\) - 1cap\)/;

const families = readdirSync(new URL('.', import.meta.url), { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

const rules = families.flatMap((family) => {
  let css;
  try {
    css = readFileSync(new URL(`./${family}/${family}.css`, import.meta.url), 'utf8');
  } catch {
    return [];
  }
  const sheet = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ');

  return [...sheet.matchAll(/@supports \(text-box: trim-both cap alphabetic\) \{(.*?)\} \}/g)]
    .flatMap((block) => block[1].split('}'))
    .filter((rule) => rule.replace(/\s*:\s*/g, ':').includes(TRIM))
    .map((rule) => ({ family, rule: rule.trim() }));
});

/**
 * The families measured in `packages/react/src/test/font-alignment.browser.test.tsx`,
 * and the segmented fields measured in `packages/react/src/test/centered-text.browser.test.tsx`.
 * A family that trims only a clamped text is in the test after this one.
 */
const TRIMMED = [
  'action-bar',
  'action-sheet',
  'breadcrumb',
  'calendar',
  'checkbox',
  'clock',
  'collapsible',
  'data-grid',
  'date-field',
  'datetime-field',
  'description-list',
  'dialog',
  'divider',
  'drawer',
  'event-calendar',
  'fab',
  'field',
  'filter-bar',
  'floating-panel',
  'inline',
  'list-item',
  'listbox',
  'loading-overlay',
  'media-viewer',
  'menu',
  'message',
  'navigation-menu',
  'page-header',
  'pagination',
  'radio-group',
  'rating',
  'saved-views',
  'section',
  'segmented-control',
  'select',
  'status-indicator',
  'stepper',
  'switch',
  'tab-bar',
  'tabs',
  'time-field',
  'timeline',
  'toggle',
  'toggle-group',
  'toolbar',
  'top-navigation',
  'transfer',
  'tree',
];

test('finds a trimmed label in every family that sets text beside a mark', () => {
  const found = new Set(rules.map(({ family }) => family));
  for (const family of TRIMMED) assert.ok(found.has(family), `${family} trims no label`);
});

/**
 * No engine trims the box of a line clamp in every case, so a clamped text that
 * stands beside a mark lies between two blank lines of the element around it:
 * the first moves it to its capitals and the second takes the length back.
 * Measured in `packages/react/src/test/clamped-text.browser.test.tsx`.
 */
test('puts a clamped text beside a mark between two blank lines', () => {
  for (const [family, clamped] of [
    ['cascader', '[data-part-node] > [data-part-label]'],
    ['combobox', '[data-part-item] > [data-part-label]'],
    ['multi-select', '[data-part-item] > [data-part-label]'],
    ['notification-center', '[data-part-content] > [data-part-title]'],
    ['select', '[data-part-item] > [data-part-label]'],
  ]) {
    const sheet = readFileSync(new URL(`./${family}/${family}.css`, import.meta.url), 'utf8')
      .replace(/\/\*[\s\S]*?\*\//g, '')
      .replace(/\s+/g, ' ');
    const back = 'calc((1lh + 1cap) / -2)';

    for (const rule of [
      `${clamped}::before { margin-block-end: ${back}; text-box: trim-start cap alphabetic; }`,
      `${clamped}::after { margin-block-start: ${back}; text-box: trim-end cap alphabetic; }`,
    ])
      assert.ok(sheet.includes(rule), `${family}: ${rule}`);
    assert.match(
      sheet,
      new RegExp(`${RegExp.escape(clamped)} > \\[data-part-text\\] \\{[^}]*-webkit-line-clamp`),
      family,
    );
  }
});

test('gives back the half-leading of every line it trims', () => {
  for (const { family, rule } of rules) {
    assert.match(rule.replace(/\s*:\s*/g, ':'), GIVEN_BACK, `${family}: ${rule.slice(0, 120)}`);
  }
});

/**
 * A trim takes nothing from a label whose words sit in a block of their own, so
 * its padding would only add: every trimmed box is one with a line of its own
 * — no block child, words only, or a generated box.
 */
test('trims only a box whose first line is its own', () => {
  for (const { family, rule } of rules) {
    const selectors = rule.slice(0, rule.indexOf('{')).split(/,(?![^()]*\))/);
    for (const selector of selectors) {
      assert.match(
        selector,
        /:not\(\s*:has\(\s*(> (:is\(div, p, ul, ol, dl, table|\*\))|\[data-part-detail\])|::before\s*$|\)::before/,
        `${family}: ${selector.trim().slice(0, 120)}`,
      );
    }
  }
});

test('trims only where the browser can, so the fallback is the normal line', () => {
  for (const family of families) {
    let css;
    try {
      css = readFileSync(new URL(`./${family}/${family}.css`, import.meta.url), 'utf8');
    } catch {
      continue;
    }
    const sheet = css.replace(/\/\*[\s\S]*?\*\//g, '').replace(/\s+/g, ' ');
    const outside = sheet.replace(
      /@supports \(text-box: trim-both cap alphabetic\) \{.*?\} \}/g,
      '',
    );
    assert.doesNotMatch(outside.replace(/\s*:\s*/g, ':'), new RegExp(TRIM), family);
  }
});
