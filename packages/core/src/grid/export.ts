/**
 * The rows as a file. CSV by RFC 4180: one record per line, CRLF between
 * records, fields separated by the delimiter, and a field that holds the
 * delimiter, a double quote or a line break wrapped in double quotes with
 * every double quote inside it doubled. The text of each cell is the grid's
 * own — the column's `format`, else the kind's — so what the reader saw is
 * what the file says, but for text a spreadsheet would run as a formula.
 */

import { cellText, type FormatOptions } from './apply';
import type { GridColumn } from './types';

export interface CsvOptions extends FormatOptions {
  /** Default `,`. */
  readonly delimiter?: string | undefined;
  /** A first record of the column labels. Default `true`. */
  readonly header?: boolean | undefined;
  /**
   * A byte-order mark before the text, which is what makes Excel read the
   * file as UTF-8. Default `false`: a mark is a byte a parser has to know
   * about, and the consumer who targets Excel asks for it.
   */
  readonly bom?: boolean | undefined;
}

/** The separators beside the file's own: a spreadsheet may split on another one. */
const NEEDS_QUOTES = /["\r\n,;\t]/;

/** The leading characters OWASP's "CSV Injection" entry names. */
const FORMULA = /^[=+\-@＝＋－＠\t\r\n]/;
const PHONE = /^\+[\d\s().-]*$/;

/** A sign, a currency, a number and its unit: no character a formula calls or refers with. */
const AMOUNT = /^[+-]\s*(?:\p{Lu}{0,3}\p{Sc}\s*)?\p{Nd}[\p{L}\p{N}\p{Sc}\s.,'’%°/]*$/u;

/**
 * A field of a CSV file: text a spreadsheet would run as a formula takes an
 * apostrophe before it, and a field that holds a separator, a quote or a line
 * break is quoted. A signed amount, a phone number and a lone sign run nothing.
 */
export function csvField(text: string, delimiter: string): string {
  const runs = FORMULA.test(text) && !isPlain(text);
  const written = runs ? `'${text}` : text;

  return NEEDS_QUOTES.test(written) || written.includes(delimiter)
    ? `"${written.replace(/"/g, '""')}"`
    : written;
}

function isPlain(text: string): boolean {
  return text === '-' || AMOUNT.test(text) || PHONE.test(text) || !Number.isNaN(Number(text));
}

/** Writes rows as CSV with the columns of a grid, for a download. */
export function toCsv<Row>(
  rows: readonly Row[],
  columns: readonly GridColumn<Row>[],
  options: CsvOptions,
): string {
  /* No columns is no file: an empty record per row would be a line of
     nothing with a header of nothing over it. */
  if (columns.length === 0) return '';
  const delimiter = options.delimiter ?? ',';
  const lines: string[] = [];
  if (options.header !== false) {
    lines.push(columns.map((column) => csvField(column.label, delimiter)).join(delimiter));
  }
  for (const row of rows) {
    lines.push(
      columns.map((column) => csvField(cellText(column, row, options), delimiter)).join(delimiter),
    );
  }
  return (options.bom ? '﻿' : '') + lines.join('\r\n') + (lines.length > 0 ? '\r\n' : '');
}
