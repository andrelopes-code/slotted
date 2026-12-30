import type { MentionText } from './model';

/** The trigger and the text typed after it, up to the caret. */
export interface MentionQuery {
  readonly trigger: string;
  readonly query: string;
  readonly start: number;
  readonly end: number;
}

/** What a trigger needs to know to read its query. */
export interface QueryRule {
  readonly trigger: string;
  readonly at?: 'anywhere' | 'start' | undefined;
  readonly allowSpaces?: boolean | undefined;
}

const LONGEST_QUERY = 64;
const OPENS = /[\s([{"'“‘«]/;

/**
 * Finds the query the caret is in. A trigger opens one at the start of the text
 * or after a space or an opening bracket; a trigger with `at: 'start'` opens one
 * only as the first character of the text. The query stops at a line break, at a
 * space unless the trigger allows spaces, and never starts inside a mention
 * already written.
 */
export function findQuery(
  current: MentionText,
  caret: number,
  rules: readonly QueryRule[],
): MentionQuery | null {
  const { text, mentions } = current;
  const floor = Math.max(0, caret - LONGEST_QUERY);

  for (let index = caret - 1; index >= floor; index -= 1) {
    const char = text.charAt(index);
    if (char === '\n') return null;
    if (mentions.some((mention) => mention.start <= index && mention.end > index)) return null;

    const rule = rules.find((item) => item.trigger === char);
    if (rule === undefined) continue;
    if (index > 0 && (rule.at === 'start' || !OPENS.test(text.charAt(index - 1)))) continue;

    const query = text.slice(index + 1, caret);
    if (/^\s/.test(query)) return null;
    if (rule.allowSpaces !== true && /\s/.test(query)) return null;
    if (/\s{2}$/.test(query)) return null;

    return { trigger: char, query, start: index, end: caret };
  }

  return null;
}
