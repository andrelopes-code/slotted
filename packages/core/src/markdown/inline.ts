/**
 * The inline pass of `parseMarkdown`: the text of one block read into nodes.
 *
 * A first scan, left to right, finds what binds tighter than emphasis — code
 * spans, then links and images — and lists the runs that can close emphasis.
 * The nodes are then written from ranges of the same source, so no character is
 * read again for each delimiter left open before it.
 */

import { MAX_DEPTH } from './markdown';
import type { MarkdownNode } from './markdown';

export type Allowed = (type: string) => boolean;

interface CodeSpan {
  readonly from: number;
  readonly to: number;
  readonly end: number;
}

interface Destination {
  readonly url: string;
  readonly title: string | null;
  readonly end: number;
}

interface Link extends Destination {
  readonly at: number;
  readonly image: boolean;
  /** The range of the label. */
  readonly from: number;
  readonly to: number;
}

/** A run of one, two or three `*` or `_`. */
interface Run {
  readonly at: number;
  readonly mark: string;
  readonly opens: boolean;
  readonly closes: boolean;
}

interface Scan {
  readonly source: string;
  readonly allowed: Allowed;
  readonly spans: ReadonlyMap<number, CodeSpan>;
  readonly links: ReadonlyMap<number, Link>;
  readonly openers: ReadonlyMap<number, string>;
  /** Where each mark closes, in order, by the link whose label it stands in. */
  readonly closers: ReadonlyMap<string, readonly number[]>;
}

/** What `scope` is outside every link. */
const NO_LINK = -1;
const PUNCTUATION = /[!-/:-@[-`{-~]/;
const ESCAPED = /\\([!-/:-@[-`{-~])/g;
const SPACE = /\s/;
const WORD = /[\p{L}\p{N}]/u;

/** Reads the text of one block, which stands `depth` nodes deep, into inline nodes. */
export function inline(source: string, allowed: Allowed, depth: number): MarkdownNode[] {
  return write(scan(source, allowed), 0, source.length, NO_LINK, depth);
}

/*
 * ── The scan ─────────────────────────────────────────────────────────────
 */

function scan(source: string, allowed: Allowed): Scan {
  const ticks = tickRuns(source);
  const spans = new Map<number, CodeSpan>();
  const links = new Map<number, Link>();
  const runs: Run[] = [];
  const brackets: { at: number; image: boolean }[] = [];
  /* A link holds no link: the brackets below this height open none. */
  let linked = 0;
  let index = 0;

  while (index < source.length) {
    const char = source[index] as string;

    if (char === '\\') {
      index += 2;
    } else if (char === '`') {
      const from = runEnd(source, index);
      const to = firstFrom(ticks.get(from - index), from);
      const end = to === -1 ? from : to + from - index;
      if (to !== -1) spans.set(index, { from, to, end });
      index = end;
    } else if (char === '*' || char === '_') {
      const end = runEnd(source, index);
      const run = readRun(source, index, end, allowed);
      if (run) runs.push(run);
      index = end;
    } else if (char === '!' && source[index + 1] === '[' && allowed('image')) {
      brackets.push({ at: index, image: true });
      index += 2;
    } else if (char === '[') {
      brackets.push({ at: index, image: false });
      index += 1;
    } else if (char === ']') {
      const bracket = brackets.pop();
      const link = bracket ? readLink(source, bracket, index, allowed) : null;
      if (link && (link.image || brackets.length >= linked)) {
        links.set(link.at, link);
        if (!link.image) linked = brackets.length;
      }
      linked = Math.min(linked, brackets.length);
      index = links.get(bracket?.at ?? NO_LINK)?.end ?? index + 1;
    } else {
      index += 1;
    }
  }

  const openers = new Map(runs.filter((run) => run.opens).map((run) => [run.at, run.mark]));

  return { source, allowed, spans, links, openers, closers: closersOf(runs, links) };
}

/** The end of the run of one repeated character that starts at `from`. */
function runEnd(source: string, from: number): number {
  let end = from + 1;
  while (source[end] === source[from]) end += 1;

  return end;
}

/** Where every run of backticks starts, by its length: a code span closes on one as long. */
function tickRuns(source: string): ReadonlyMap<number, readonly number[]> {
  const runs = new Map<number, number[]>();
  let index = source.indexOf('`');

  while (index !== -1) {
    const end = runEnd(source, index);
    append(runs, end - index, index);
    index = source.indexOf('`', end);
  }

  return runs;
}

/**
 * A run opens when the character after it is not a space, and closes when the
 * one before it is not; `_` also refuses both inside a word, so `snake_case`
 * stays text.
 * shortcut: not CommonMark's delimiter stack — runs of unequal length
 * (`**a*`) and the rule of three stay text; upgrade to the stack if a consumer
 * meets one in a real answer.
 */
function readRun(source: string, at: number, end: number, allowed: Allowed): Run | null {
  const mark = source.slice(at, end);
  if (mark.length > 3) return null;
  if (mark.length !== 2 && !allowed('emphasis')) return null;
  if (mark.length !== 1 && !allowed('strong')) return null;

  const before = source[at - 1];
  const after = source[end];
  const inWord = (char: string | undefined) =>
    mark.startsWith('_') && char !== undefined && WORD.test(char);

  return {
    at,
    mark,
    opens: after !== undefined && !SPACE.test(after) && !inWord(before),
    closes: before !== undefined && !SPACE.test(before) && !inWord(after),
  };
}

function readLink(
  source: string,
  bracket: { at: number; image: boolean },
  to: number,
  allowed: Allowed,
): Link | null {
  const { at, image } = bracket;
  if (source[to + 1] !== '(' || !allowed(image ? 'image' : 'link')) return null;

  const destination = readDestination(source, to + 2);

  return destination && { at, image, from: at + (image ? 2 : 1), to, ...destination };
}

/** The URL and the title between the parentheses of a link, from after the first one. */
function readDestination(source: string, from: number): Destination | null {
  const start = skipSpaces(source, from);
  const angled = source[start] === '<';
  const stop = angled ? angledEnd(source, start + 1) : bareEnd(source, start);
  if (stop === -1) return null;

  const url = source.slice(angled ? start + 1 : start, stop).replace(ESCAPED, '$1');
  const after = angled ? stop + 1 : stop;
  const next = skipSpaces(source, after);
  if (source[next] === ')') return { url, title: null, end: next + 1 };

  const quote = source[next];
  if (next === after || (quote !== '"' && quote !== "'")) return null;

  let close = next + 1;
  while (close < source.length && source[close] !== quote) close += source[close] === '\\' ? 2 : 1;
  const end = skipSpaces(source, close + 1);
  if (source[end] !== ')') return null;

  return { url, title: source.slice(next + 1, close).replace(ESCAPED, '$1'), end: end + 1 };
}

function skipSpaces(source: string, from: number): number {
  let index = from;
  while (source[index] === ' ' || source[index] === '\t' || source[index] === '\n') index += 1;

  return index;
}

function angledEnd(source: string, from: number): number {
  let index = from;
  while (index < source.length && !'<>\n'.includes(source[index] as string)) index += 1;

  return source[index] === '>' ? index : -1;
}

/** Up to a space or the parenthesis that closes the link; the URL may hold one pair of its own. */
function bareEnd(source: string, from: number): number {
  let index = from;
  let inside = false;

  while (index < source.length) {
    const char = source[index] as string;
    if (SPACE.test(char)) break;
    if (char === '(') {
      if (inside) return -1;
      inside = true;
    } else if (char === ')') {
      if (!inside) break;
      inside = false;
    }
    index += char === '\\' ? 2 : 1;
  }

  return inside ? -1 : index;
}

/**
 * Where each mark closes. A run in the label of a link closes only what opened
 * in that label, because the link binds tighter.
 */
function closersOf(
  runs: readonly Run[],
  links: ReadonlyMap<number, Link>,
): ReadonlyMap<string, readonly number[]> {
  const ordered = [...links.values()].sort((a, b) => a.at - b.at);
  const around: Link[] = [];
  const closers = new Map<string, number[]>();
  let next = 0;

  for (const run of runs) {
    while (next < ordered.length && (ordered[next] as Link).at < run.at) {
      around.push(ordered[next] as Link);
      next += 1;
    }
    while (around.length > 0 && (around.at(-1) as Link).end <= run.at) around.pop();

    if (run.closes) append(closers, closerKey(around.at(-1)?.at ?? NO_LINK, run.mark), run.at);
  }

  return closers;
}

function closerKey(scope: number, mark: string): string {
  return `${scope}${mark}`;
}

function append<Key>(lists: Map<Key, number[]>, key: Key, value: number) {
  const list = lists.get(key);
  if (list) list.push(value);
  else lists.set(key, [value]);
}

/** The first of the ordered positions at or after `from`, or -1. */
function firstFrom(positions: readonly number[] | undefined, from: number): number {
  if (positions === undefined) return -1;

  let low = 0;
  let high = positions.length;
  while (low < high) {
    const middle = (low + high) >> 1;
    if ((positions[middle] as number) < from) low = middle + 1;
    else high = middle;
  }

  return positions[low] ?? -1;
}

/*
 * ── The nodes ────────────────────────────────────────────────────────────
 */

/** Writes the nodes of `source` between two positions; `scope` is the link they are the label of. */
function write(
  scanned: Scan,
  from: number,
  to: number,
  scope: number,
  depth: number,
): MarkdownNode[] {
  const { source, allowed, spans, links, openers, closers } = scanned;
  if (depth >= MAX_DEPTH) return [{ type: 'text', value: source.slice(from, to) }];

  const out: MarkdownNode[] = [];
  let words: string[] = [];
  /* Where the text not yet in `words` starts. */
  let start = from;
  let index = from;

  const keep = (end: number, next: number, written = '') => {
    words.push(source.slice(start, end), written);
    start = next;
    index = next;
  };
  const push = (node: MarkdownNode, end: number, next: number) => {
    keep(end, next);
    const value = words.join('');
    if (value !== '') out.push({ type: 'text', value });
    words = [];
    out.push(node);
  };

  while (index < to) {
    const char = source[index] as string;
    const link = links.get(index);
    const span = spans.get(index);

    if (char === '\\') {
      const next = source[index + 1];
      if (next === '\n' && allowed('break')) push({ type: 'break' }, index, index + 2);
      else if (next !== undefined && PUNCTUATION.test(next)) keep(index, index + 2, next);
      else index += 1;
    } else if (char === '\n') {
      let end = index;
      while (end > start && source[end - 1] === ' ') end -= 1;
      if (index - end >= 2 && allowed('break')) push({ type: 'break' }, end, index + 1);
      else keep(end, index + 1, '\n');
    } else if (span) {
      /* What a span would have held is literal when the type is not allowed. */
      if (allowed('inlineCode')) push(codeNode(source, span), index, span.end);
      else index = span.end;
    } else if (link) {
      push(linkNode(link, write(scanned, link.from, link.to, link.at, depth + 1)), index, link.end);
    } else if (char === '*' || char === '_') {
      const mark = openers.get(index);
      const inner = index + (mark?.length ?? 0);
      const close = mark ? firstFrom(closers.get(closerKey(scope, mark)), inner) : -1;
      if (mark && close !== -1 && close < to) {
        const children = write(scanned, inner, close, scope, depth + 1);
        push(emphasisNode(mark, children), index, close + mark.length);
      } else index = runEnd(source, index);
    } else index = char === '`' ? runEnd(source, index) : index + 1;
  }

  keep(to, to);
  const value = words.join('');
  if (value !== '') out.push({ type: 'text', value });

  return out;
}

function codeNode(source: string, { from, to }: CodeSpan): MarkdownNode {
  const value = source.slice(from, to).replace(/\n/g, ' ');
  const padded = value.startsWith(' ') && value.endsWith(' ') && value.trim() !== '';

  return { type: 'inlineCode', value: padded ? value.slice(1, -1) : value };
}

function linkNode({ image, url, title }: Link, children: readonly MarkdownNode[]): MarkdownNode {
  return image
    ? { type: 'image', url, title, alt: plainText(children) }
    : { type: 'link', url, title, children };
}

function emphasisNode(mark: string, children: readonly MarkdownNode[]): MarkdownNode {
  if (mark.length === 1) return { type: 'emphasis', children };

  const strong = { type: 'strong', children };

  return mark.length === 2 ? strong : { type: 'emphasis', children: [strong] };
}

/** The words of inline nodes, which an image's `alt` is: its label without the markup. */
function plainText(nodes: readonly MarkdownNode[]): string {
  return nodes.map((node) => node.value ?? node.alt ?? plainText(node.children ?? [])).join('');
}
