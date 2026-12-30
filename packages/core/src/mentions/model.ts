/** One mention inside the text the textarea shows: `text.slice(start, end)` is its trigger and label. */
export interface Mention {
  readonly trigger: string;
  readonly label: string;
  readonly id: string;
  readonly start: number;
  readonly end: number;
}

/** The text a reader sees and the mentions laid over it. */
export interface MentionText {
  readonly text: string;
  readonly mentions: readonly Mention[];
}

/** A piece of a parsed value: plain text, or one mention. */
export type MentionSegment =
  | { readonly kind: 'text'; readonly text: string }
  | {
      readonly kind: 'mention';
      readonly trigger: string;
      readonly label: string;
      readonly id: string;
    };

/**
 * Reads a value written as `<trigger>[<label>](<id>)`. A trigger followed by
 * backslashes and `[` is literal text with one backslash fewer, which is how
 * `serializeMentions` writes text that would otherwise read as a mention.
 */
export function parseMentionText(value: string, triggers: readonly string[]): MentionText {
  let text = '';
  const mentions: Mention[] = [];
  const closing = closers(value);
  let index = 0;

  while (index < value.length) {
    const char = value.charAt(index);
    if (!triggers.includes(char)) {
      text += char;
      index += 1;
      continue;
    }

    const mention = readMention(value, index, closing);
    if (mention !== null) {
      const start = text.length;
      text += char + mention.label;
      mentions.push({
        trigger: char,
        label: mention.label,
        id: mention.id,
        start,
        end: text.length,
      });
      index = mention.next;
      continue;
    }

    const escaped = /^\\+\[/.exec(value.slice(index + 1));
    if (escaped !== null) {
      text += char + escaped[0].slice(1);
      index += 1 + escaped[0].length;
      continue;
    }

    text += char;
    index += 1;
  }

  return { text, mentions };
}

/** Writes the text and its mentions back as the value `parseMentionText` reads. */
export function serializeMentions(
  { text, mentions }: MentionText,
  triggers: readonly string[],
): string {
  let value = '';
  let cursor = 0;

  for (const mention of [...mentions].sort((a, b) => a.start - b.start)) {
    value += escapeText(text.slice(cursor, mention.start), triggers);
    value += `${mention.trigger}[${escape(mention.label, ']')}](${escape(mention.id, ')')})`;
    cursor = mention.end;
  }

  return value + escapeText(text.slice(cursor), triggers);
}

/** The value as a list of text and mention pieces, for rendering it outside the textarea. */
export function parseMentions(value: string, triggers: readonly string[]): MentionSegment[] {
  const { text, mentions } = parseMentionText(value, triggers);
  const segments: MentionSegment[] = [];
  let cursor = 0;

  for (const { trigger, label, id, start, end } of mentions) {
    if (start > cursor) segments.push({ kind: 'text', text: text.slice(cursor, start) });
    segments.push({ kind: 'mention', trigger, label, id });
    cursor = end;
  }

  if (cursor < text.length) segments.push({ kind: 'text', text: text.slice(cursor) });

  return segments;
}

function readMention(
  value: string,
  at: number,
  closing: ReturnType<typeof closers>,
): { label: string; id: string; next: number } | null {
  if (value.charAt(at + 1) !== '[') return null;

  const label = closing(at + 2, ']');
  if (label === -1 || value.charAt(label + 1) !== '(') return null;

  const id = closing(label + 2, ')');
  if (id === -1) return null;

  return {
    label: unescape(value.slice(at + 2, label)),
    id: unescape(value.slice(label + 2, id)),
    next: id + 1,
  };
}

/**
 * Where the first `close` no backslash escapes stands, on the line of `from`,
 * or -1. Every start before that answer has the same one, so it is kept: a
 * value of unfinished mentions is read once and not once per trigger.
 */
function closers(value: string): (from: number, close: ']' | ')') => number {
  const known = { ']': { from: 0, to: -1, at: -1 }, ')': { from: 0, to: -1, at: -1 } };

  return (from, close) => {
    const last = known[close];
    if (from >= last.from && from <= last.to) return last.at;

    let index = from;
    while (index < value.length && value.charAt(index) !== close && value.charAt(index) !== '\n') {
      index += value.charAt(index) === '\\' ? 2 : 1;
    }

    const at = value.charAt(index) === close ? index : -1;
    known[close] = { from, to: index, at };

    return at;
  };
}

function unescape(part: string): string {
  return part.replace(/\\([\s\S])/g, '$1');
}

function escape(part: string, close: string): string {
  return part.replace(/\s+/g, ' ').replace(/\\/g, '\\\\').replaceAll(close, `\\${close}`);
}

function escapeText(text: string, triggers: readonly string[]): string {
  let out = '';

  for (let index = 0; index < text.length; index += 1) {
    const char = text.charAt(index);
    out += char;
    if (triggers.includes(char) && /^\\*\[/.test(text.slice(index + 1))) out += '\\';
  }

  return out;
}
