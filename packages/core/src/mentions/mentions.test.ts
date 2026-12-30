import { describe, expect, it } from 'vitest';

import { applyTextChange, insertMention, mentionBefore, removeMention } from './edit';
import { filterMentions } from './filter';
import { parseMentionText, parseMentions, serializeMentions } from './model';
import { findQuery } from './query';

const TRIGGERS = ['@', '#'];

describe('the markup', () => {
  it('reads mentions and writes them back unchanged', () => {
    const value = 'Ask @[Ana Lima](user:12) about #[Invoice 88](issue:88).';
    const parsed = parseMentionText(value, TRIGGERS);

    expect(parsed.text).toBe('Ask @Ana Lima about #Invoice 88.');
    expect(parsed.mentions).toEqual([
      { trigger: '@', label: 'Ana Lima', id: 'user:12', start: 4, end: 13 },
      { trigger: '#', label: 'Invoice 88', id: 'issue:88', start: 20, end: 31 },
    ]);
    expect(serializeMentions(parsed, TRIGGERS)).toBe(value);
  });

  it('escapes a hostile label and id, and text that would read as a mention', () => {
    const text = { text: '@a]b) and @[x', mentions: [] };
    const withMention = insertMention(
      text,
      { start: 0, end: 5 },
      { trigger: '@', label: 'a]b)', id: 'u)1' },
    );
    const value = serializeMentions(withMention.text, TRIGGERS);

    expect(value).toBe('@[a\\]b)](u\\)1) and @\\[x');
    expect(parseMentionText(value, TRIGGERS)).toEqual(withMention.text);
  });

  it('keeps a backslash typed between a trigger and a bracket', () => {
    const text = { text: 'see @\\[x]', mentions: [] };

    expect(parseMentionText(serializeMentions(text, TRIGGERS), TRIGGERS).text).toBe('see @\\[x]');
  });

  it('reads a long run of unfinished mentions in one pass', { timeout: 1000 }, () => {
    const unclosedId = '@[a]('.repeat(40_000);
    const unclosedLabel = `${'@['.repeat(40_000)}]`;

    expect(parseMentionText(unclosedId, TRIGGERS)).toEqual({ text: unclosedId, mentions: [] });
    expect(parseMentionText(unclosedLabel, TRIGGERS).mentions).toEqual([]);
  });

  it('keeps a bracket and an escaped closer inside a label and an id', () => {
    const [mention] = parseMentionText('@[a @[b \\] c](u\\)1)', TRIGGERS).mentions;

    expect(mention).toMatchObject({ label: 'a @[b ] c', id: 'u)1' });
  });

  it('lists the value as text and mention pieces', () => {
    expect(parseMentions('Hi @[Ana](u1)!', TRIGGERS)).toEqual([
      { kind: 'text', text: 'Hi ' },
      { kind: 'mention', trigger: '@', label: 'Ana', id: 'u1' },
      { kind: 'text', text: '!' },
    ]);
  });
});

describe('an edit', () => {
  const current = parseMentionText('Ask @[Ana](u1) now', TRIGGERS);

  it('moves the mentions after it', () => {
    const next = applyTextChange(current, 'Please ask @Ana now');

    expect(next.mentions).toEqual([{ trigger: '@', label: 'Ana', id: 'u1', start: 11, end: 15 }]);
  });

  it('turns a mention it touches back into text', () => {
    expect(applyTextChange(current, 'Ask @Anna now').mentions).toEqual([]);
  });

  it('leaves a mention alone when typing right after it', () => {
    expect(applyTextChange(current, 'Ask @Ana, now').mentions).toHaveLength(1);
  });

  it('inserts a mention in place of the query, with one space after it', () => {
    const typed = applyTextChange(current, 'Ask @Ana now @jo');
    const { text, caret } = insertMention(
      typed,
      { start: 13, end: 16 },
      { trigger: '@', label: 'Joan Reyes', id: 'u2' },
    );

    expect(text.text).toBe('Ask @Ana now @Joan Reyes ');
    expect(caret).toBe(25);
    expect(text.mentions.map((item) => item.id)).toEqual(['u1', 'u2']);
  });

  it('does not double the space before existing text', () => {
    const typed = applyTextChange(current, 'Ask @An @Ana now');
    const { text } = insertMention(
      { ...typed, mentions: [] },
      { start: 4, end: 7 },
      { trigger: '@', label: 'Ana', id: 'u1' },
    );

    expect(text.text).toBe('Ask @Ana @Ana now');
  });

  it('removes the mention right before the caret, whole', () => {
    const mention = mentionBefore(current, 8);

    expect(mention?.id).toBe('u1');
    expect(removeMention(current, mention!).text).toBe('Ask  now');
    expect(mentionBefore(current, 7)).toBeUndefined();
  });
});

describe('the query', () => {
  const rules = [{ trigger: '@' }, { trigger: '#', allowSpaces: true }];
  const at = (text: string, caret = text.length) => findQuery({ text, mentions: [] }, caret, rules);

  it('opens at the start, after a space or a bracket', () => {
    expect(at('@an')).toEqual({ trigger: '@', query: 'an', start: 0, end: 3 });
    expect(at('Hi (@an')?.query).toBe('an');
    expect(at('Hi @')?.query).toBe('');
  });

  it('opens a trigger of the start only as the first character of the text', () => {
    const commands = [{ trigger: '/', at: 'start' as const }];
    const from = (text: string) => findQuery({ text, mentions: [] }, text.length, commands);

    expect(from('/as')).toEqual({ trigger: '/', query: 'as', start: 0, end: 3 });
    expect(from('3 /')).toBeNull();
    expect(from('Hello\n/as')).toBeNull();
  });

  it('does not open inside a word, such as an email address', () => {
    expect(at('ana@example')).toBeNull();
  });

  it('stops at a space unless the trigger allows spaces, then at two', () => {
    expect(at('@ana lima')).toBeNull();
    expect(at('#invoice 88')?.query).toBe('invoice 88');
    expect(at('#invoice  ')).toBeNull();
    expect(at('@ ana')).toBeNull();
  });

  it('stops at a line break and never inside a mention', () => {
    expect(at('@an\nx')).toBeNull();
    const written = parseMentionText('@[Ana](u1)', TRIGGERS);

    expect(findQuery(written, 3, rules)).toBeNull();
  });
});

describe('the filter', () => {
  /* Escaped accents: the case is accented names, not text in another language. */
  const people = [
    { label: 'Chlo\u00e9 \u00c9mery' },
    { label: '\u00c9mile Ana' },
    { label: 'Ana Lima' },
  ];

  it('matches a label or a word of it, accents and case aside, labels that start with it first', () => {
    expect(filterMentions(people, 'an').map((item) => item.label)).toEqual([
      'Ana Lima',
      '\u00c9mile Ana',
    ]);
    expect(filterMentions(people, 'EME').map((item) => item.label)).toEqual([
      'Chlo\u00e9 \u00c9mery',
    ]);
    expect(filterMentions(people, '')).toHaveLength(3);
  });
});
