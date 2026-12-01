import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';

const source = new URL('.', import.meta.url).pathname;

/**
 * A family's internal layers never leave it. A part with a `z-index` under a
 * root that makes no stacking context joins the nearest one above: the framed
 * collapsible's edge, at `z-index: 1`, was painted over a bottom sheet's
 * sticky header, at 1 too and earlier in the tree, and a switch or an OTP
 * input in a sheet's form did the same.
 *
 * A widget with layers makes its root a stacking context. A family that holds
 * the consumer's content does not: a stacking context on its root holds a
 * fixed descendant, a chart in full screen, under the page around it. Such a
 * family draws a frame by tree order, with no `z-index`, and keeps the layers
 * it needs on parts that hold none of that content. A family whose layer is
 * meant to stand over the page is listed apart, with the reason.
 */
const CONTAINERS = {
  accordion: 'its panels hold the consumer’s content',
  badge: 'its anchor wraps the consumer’s element',
  carousel: 'its slides hold the consumer’s content',
  collapsible: 'its panel holds the consumer’s content',
  'dashboard-grid': 'its widgets hold the consumer’s content, charts among it',
  'data-list': 'its items hold the consumer’s content',
  'detail-panel': 'it holds the consumer’s content',
  list: 'its items hold the consumer’s content',
  'message-scroller': 'its messages hold the consumer’s content',
  'notification-center': 'its items hold the consumer’s content',
  page: 'it holds the consumer’s content',
  section: 'it holds the consumer’s content',
  timeline: 'its items hold the consumer’s content',
  toolbar: 'it holds the consumer’s controls',
};

const ESCAPES = {
  'app-shell': 'the shell is the page: its skip link, scrim and overlay panes stand over all of it',
  'navigation-menu': 'its content is a popover-level panel over the page below the bar',
  sheet:
    'it is shared by the families that present a sheet; its layer is fixed over the whole page',
  'tags-input': 'its suggestions are a popover-level list over the page below the field',
  'top-navigation': 'its panel is a popover-level surface over the page below the bar',
};

/** What makes an element a stacking context, as written in a declaration block. */
const CONTEXT = [
  /(^|;)isolation:isolate/,
  /(^|;)position:(fixed|sticky)/,
  /(^|;)transform:(?!none)/,
  /(^|;)contain:[^;]*(paint|layout|strict|content)/,
  /(^|;)will-change:[^;]*(transform|opacity)/,
];

const families = readdirSync(source).filter((family) =>
  existsSync(join(source, family, `${family}.css`)),
);

for (const family of families) {
  if (family in ESCAPES) continue;
  const rules = parse(readFileSync(join(source, family, `${family}.css`), 'utf8'));
  const root = (selector) => isRoot(family, selector);
  const rootRules = rules.filter(({ selectors }) => selectors.some(root));

  if (family in CONTAINERS) {
    test(`${family}: holds the consumer's content, so its root makes no stacking context`, () => {
      for (const { body } of rootRules) {
        assert.doesNotMatch(body, /(^|;)isolation:isolate/, `${family}: ${CONTAINERS[family]}`);
      }
      for (const { body, selectors } of rules) {
        const frame = selectors.find(
          (selector) => root(selector.split('::')[0]) && selector.includes('::'),
        );
        if (frame !== undefined) assert.doesNotMatch(body, /(^|;)z-index:/, `${frame} is layered`);
      }
    });
    continue;
  }

  test(`${family}: a layered part stays inside its root`, () => {
    const layered = rules.filter(
      ({ body, selectors }) => /(^|;)z-index:/.test(body) && !selectors.every(root),
    );
    if (layered.length === 0) return;

    const isolated = rootRules.some(
      ({ body }) =>
        CONTEXT.some((pattern) => pattern.test(body)) ||
        (/(^|;)position:(relative|absolute)/.test(body) && /(^|;)z-index:(?!auto)/.test(body)),
    );
    const parts = layered.map(({ selectors }) => selectors[0]).join(', ');
    assert.ok(isolated, `${family} layers ${parts} with no stacking context on its root`);
  });
}

/** The innermost rules of a sheet, nested at-rules included, comments and whitespace out. */
function parse(css) {
  const flat = css
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\s+/g, ' ')
    .replace(/\s*([{};:,>])\s*/g, '$1');

  return [...flat.matchAll(/([^{}@;]+)\{([^{}]*)\}/g)].map(([, selector, body]) => ({
    body,
    selectors: splitList(selector.trim()),
  }));
}

/** A selector list split at its top-level commas, so `:is(a, b)` stays one member. */
function splitList(list) {
  const members = [];
  let depth = 0;
  let start = 0;
  for (let index = 0; index < list.length; index += 1) {
    const char = list[index];
    if (char === '(') depth += 1;
    else if (char === ')') depth -= 1;
    else if (char === ',' && depth === 0) {
      members.push(list.slice(start, index).trim());
      start = index + 1;
    }
  }
  members.push(list.slice(start).trim());

  return members;
}

/** The family's own element in any state: one compound, no combinator and no pseudo-element. */
function isRoot(family, selector) {
  const compound = selector.replace(/\([^()]*\)/g, '()');
  if (/[ >~+]|::/.test(compound)) return false;

  return compound.startsWith(`[data-ui-${family}]`) || compound.startsWith(':scope');
}
