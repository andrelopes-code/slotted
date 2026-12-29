import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `mentions` writes on its own. */
export interface MentionsMessages {
  /** The list's accessible name. */
  readonly suggestions: Message;
  /** The list's status row while a search is answering. */
  readonly loading: Message;
  /** The list's status row when nothing matches the query. */
  readonly empty: Message<{ query: string }>;
  /** The list's status row when the search failed. */
  readonly error: Message;
  /** The status row's button that runs a failed search again. */
  readonly retry: Message;
  /** Announced when a search settles. */
  readonly results: Message<{ count: number }>;
}

export const en: MentionsMessages = {
  suggestions: 'Suggestions',
  loading: 'Searching…',
  empty: 'No matches for “{query}”',
  error: 'Search failed',
  retry: 'Try again',
  results: '{count, plural, =0 {No suggestions} one {# suggestion} other {# suggestions}}',
};

/**
 * The words `mentions` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const mentionsMessages: MessageFamily<'mentions', MentionsMessages> = {
  name: 'mentions',
  base: en,
};
