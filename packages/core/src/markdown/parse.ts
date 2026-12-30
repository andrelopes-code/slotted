/**
 * A CommonMark subset read into mdast, for a source that arrives as text — a
 * language model's answer — with no parser of the consumer's own.
 *
 * Blocks: paragraphs, ATX headings, fenced code, block quotes, thematic
 * breaks, GFM tables, and bullet and ordered lists nested by indentation.
 * Inline: code spans, strong, emphasis, links, images, backslash escapes and
 * hard breaks. An image's URL goes through `transformUrl` as a link's does.
 * A construct whose mdast type is outside `allow` is not recognized, so its
 * syntax stays in the text. Anything else — HTML, reference links,
 * footnotes, setext headings, indented code — is text too; remark or
 * marked through `fromMarkedTokens` read the whole of CommonMark and GFM.
 */

import { inline } from './inline';
import type { Allowed } from './inline';
import { MARKDOWN_TYPES, MAX_DEPTH, MAX_EMPTY_CELLS } from './markdown';
import type { MarkdownNode } from './markdown';

export interface ParseMarkdownOptions {
  /** The mdast types whose syntax is read. Defaults to the family's own default allowlist. */
  readonly allow?: readonly string[] | undefined;
}

/* No part of a pattern below can match what the part before it gave up: a line is anyone's text. */
/* A backtick after a fence of backticks makes the line a code span; after tildes it is info. */
const FENCE = /^ {0,3}(?!`+[^`\n]+`)(`{3,}|~{3,})[ \t]*([^\n]*)$/;
const HEADING = /^ {0,3}(#{1,6})(?:[ \t]+([^\n]*))?$/;
const RULE = /^ {0,3}([-*_])(?:[ \t]*\1){2,}[ \t]*$/;
const QUOTE = /^ {0,3}> ?/;
const ITEM = /^( {0,3})([-*+]|\d{1,9}[.)])(?:([ \t]+)(.*)|$)/;
const DELIMITER = /^:?-+:?$/;

/** Parses Markdown text into the tree `prepareMarkdown` takes, with no dependency. */
export function parseMarkdown(source: string, options: ParseMarkdownOptions = {}): MarkdownNode {
  const allow = new Set(options.allow ?? MARKDOWN_TYPES);
  const allowed: Allowed = (type) => allow.has(type);
  return { type: 'root', children: blocks(source.replace(/\r\n?/g, '\n').split('\n'), allowed, 0) };
}

const blank = (line: string) => line.trim() === '';

/**
 * The cells of a table row: split on every pipe a backslash does not escape,
 * without the pipes that open and close the row, and with `\|` read as `|`.
 */
function cells(line: string): string[] {
  const out: string[] = [];
  let cell = '';
  for (let index = 0; index < line.length; index += 1) {
    const char = line[index] as string;
    if (char === '\\' && line[index + 1] === '|') {
      cell += '|';
      index += 1;
    } else if (char === '|') {
      out.push(cell);
      cell = '';
    } else {
      cell += char;
    }
  }
  out.push(cell);
  if (line.trimStart().startsWith('|')) out.shift();
  if (/(?:^|[^\\])\|[ \t]*$/.test(line)) out.pop();
  return out.map((part) => part.trim());
}

/** The alignment of each column when `lines[index]` opens a table, or `null`. */
function tableAt(
  lines: readonly string[],
  index: number,
): ('left' | 'right' | 'center' | null)[] | null {
  const header = lines[index];
  const delimiter = lines[index + 1];
  if (header === undefined || delimiter === undefined) return null;
  if (!header.includes('|') || !delimiter.includes('|')) return null;
  const marks = cells(delimiter);
  if (!marks.every((mark) => DELIMITER.test(mark))) return null;
  if (cells(header).length !== marks.length) return null;
  return marks.map((mark) =>
    mark.startsWith(':') && mark.endsWith(':')
      ? 'center'
      : mark.startsWith(':')
        ? 'left'
        : mark.endsWith(':')
          ? 'right'
          : null,
  );
}

/** Whether a line opens a block that ends the paragraph above it. */
function interrupts(line: string, allowed: Allowed): boolean {
  if (allowed('code') && FENCE.test(line)) return true;
  if (allowed('heading') && HEADING.test(line)) return true;
  if (allowed('thematicBreak') && RULE.test(line)) return true;
  if (allowed('blockquote') && QUOTE.test(line)) return true;
  const item = allowed('list') ? ITEM.exec(line) : null;
  /* CommonMark: an ordered list interrupts a paragraph only from 1, and an empty item never does. */
  return (
    item !== null &&
    item[4] !== undefined &&
    item[4].trim() !== '' &&
    /^(?:[-*+]|1[.)])$/.test(item[2] ?? '')
  );
}

/** Reads the blocks of `lines`, which stand `depth` nodes deep; past the limit none nests. */
function blocks(lines: readonly string[], allowed: Allowed, depth: number): MarkdownNode[] {
  const nests = depth < MAX_DEPTH;
  const out: MarkdownNode[] = [];
  let index = 0;
  while (index < lines.length) {
    const line = lines[index] as string;
    if (blank(line)) {
      index += 1;
      continue;
    }

    const fence = allowed('code') ? FENCE.exec(line) : null;
    if (fence) {
      const mark = fence[1] as string;
      const info = fence[2] ?? '';
      const lang = /^\S*/.exec(info)?.[0] ?? '';
      const body: string[] = [];
      index += 1;
      while (index < lines.length) {
        const next = lines[index] as string;
        const close = /^ {0,3}(`{3,}|~{3,})[ \t]*$/.exec(next);
        if (
          close &&
          (close[1] as string)[0] === mark[0] &&
          (close[1] as string).length >= mark.length
        ) {
          index += 1;
          break;
        }
        body.push(next);
        index += 1;
      }
      out.push({
        type: 'code',
        lang: lang || null,
        meta: info.slice(lang.length).trimStart() || null,
        value: body.join('\n'),
      });
      continue;
    }

    const heading = allowed('heading') ? HEADING.exec(line) : null;
    if (heading) {
      out.push({
        type: 'heading',
        depth: (heading[1] as string).length,
        children: inline(headingText(heading[2] ?? ''), allowed, depth + 1),
      });
      index += 1;
      continue;
    }

    if (allowed('thematicBreak') && RULE.test(line)) {
      out.push({ type: 'thematicBreak' });
      index += 1;
      continue;
    }

    if (nests && allowed('blockquote') && QUOTE.test(line)) {
      const body: string[] = [];
      /* shortcut: no lazy continuation — every line of a quote carries its `>`. */
      while (index < lines.length && QUOTE.test(lines[index] as string)) {
        body.push((lines[index] as string).replace(QUOTE, ''));
        index += 1;
      }
      out.push({ type: 'blockquote', children: blocks(body, allowed, depth + 1) });
      continue;
    }

    const item = nests && allowed('list') ? ITEM.exec(line) : null;
    if (item) {
      index = list(lines, index, allowed, depth, out);
      continue;
    }

    const align = allowed('table') ? tableAt(lines, index) : null;
    if (align) {
      let empty = 0;
      /* GFM: a short row takes empty cells, up to a limit, and a long one drops the excess. */
      const row = (source: string): MarkdownNode => {
        const written = cells(source).slice(0, align.length);
        empty += align.length - written.length;
        const count = empty > MAX_EMPTY_CELLS ? written.length : align.length;

        return {
          type: 'tableRow',
          children: Array.from({ length: count }, (_, column) => ({
            type: 'tableCell',
            children: inline(written[column] ?? '', allowed, depth + 3),
          })),
        };
      };
      const rows = [row(line)];
      index += 2;
      while (
        index < lines.length &&
        !blank(lines[index] as string) &&
        !interrupts(lines[index] as string, allowed)
      ) {
        rows.push(row(lines[index] as string));
        index += 1;
      }
      out.push({ type: 'table', align, children: rows });
      continue;
    }

    const body: string[] = [line];
    index += 1;
    while (
      index < lines.length &&
      !blank(lines[index] as string) &&
      !interrupts(lines[index] as string, allowed) &&
      !(allowed('table') && tableAt(lines, index))
    ) {
      body.push(lines[index] as string);
      index += 1;
    }
    out.push({
      type: 'paragraph',
      children: inline(
        body.map((part) => part.replace(/^[ \t]+/, '')).join('\n'),
        allowed,
        depth + 1,
      ),
    });
  }
  return out;
}

/** The words of a heading, without the run of `#` that may close it. */
function headingText(text: string): string {
  const words = text.trimEnd();
  let end = words.length;
  while (words[end - 1] === '#') end -= 1;

  return /[ \t]/.test(words[end - 1] ?? '') ? words.slice(0, end).trimEnd() : words;
}

/** Reads the list that starts at `start` into `out` and returns the index after it. */
function list(
  lines: readonly string[],
  start: number,
  allowed: Allowed,
  depth: number,
  out: MarkdownNode[],
): number {
  const first = ITEM.exec(lines[start] as string) as RegExpExecArray;
  const marker = first[2] as string;
  const ordered = /\d/.test(marker);
  const delimiter = marker.slice(-1);
  const sameKind = (other: string) =>
    ordered ? /\d/.test(other) && other.slice(-1) === delimiter : other === marker;

  const items: string[][] = [];
  let index = start;
  let spread = false;
  while (index < lines.length) {
    const match = ITEM.exec(lines[index] as string);
    if (!match || !sameKind(match[2] as string)) break;
    const gap = (match[3] ?? ' ').length;
    /* A gap of five or more is a gap of one followed by indented content. */
    const indent = (match[1] as string).length + (match[2] as string).length + (gap > 4 ? 1 : gap);
    const body = [
      match[4] === undefined ? '' : gap > 4 ? ' '.repeat(gap - 1) + match[4] : match[4],
    ];
    index += 1;
    let blanks = 0;
    while (index < lines.length) {
      const next = lines[index] as string;
      if (blank(next)) {
        blanks += 1;
        body.push('');
        index += 1;
        continue;
      }
      const leading = (/^ */.exec(next) as RegExpExecArray)[0].length;
      if (leading >= indent) {
        /* A blank line between two blocks of one item makes the list loose. */
        if (blanks > 0) spread = true;
        blanks = 0;
        body.push(next.slice(indent));
        index += 1;
        continue;
      }
      /* A lazy line continues the item's paragraph. */
      if (blanks === 0 && !interrupts(next, allowed) && !ITEM.test(next)) {
        body.push(next.trimStart());
        index += 1;
        continue;
      }
      break;
    }
    while (body.length > 0 && body.at(-1) === '') body.pop();
    items.push(body);
    if (blanks > 0) {
      const next = lines[index];
      const match = next === undefined ? null : ITEM.exec(next);
      if (!match || !sameKind(match[2] as string)) break;
      spread = true;
    }
  }

  out.push({
    type: 'list',
    ordered,
    start: ordered ? Number.parseInt(marker, 10) : null,
    spread,
    children: items.map((body) => ({
      type: 'listItem',
      spread: false,
      checked: null,
      children: blocks(body, allowed, depth + 2),
    })),
  });
  return index;
}
