import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `multi-select` writes on its own. */
export interface MultiSelectMessages {
  readonly chosen: Message<{ count: number }>;
  readonly clear: Message;
  readonly count: Message<{ count: number }>;
  readonly counter: Message<{ count: number; max: number }>;
  readonly create: Message<{ query: string }>;
  /** The button that ends the sheet a phone draws the list in. */
  readonly done: Message;
  readonly empty: Message;
  readonly loading: Message;
  readonly more: Message<{ count: number }>;
  readonly remove: Message<{ label: string }>;
  readonly reorder: Message<{ label: string; position: number; count: number }>;
  /** The name of the search field at the top of the sheet a phone draws the list in. */
  readonly search: Message;
  readonly searchPlaceholder: Message;
  readonly trigger: Message;
}

export const en: MultiSelectMessages = {
  chosen: '{count} chosen',
  clear: 'Clear',
  count: '{count, plural, one {# result} other {# results}}',
  counter: '{count} of {max}',
  create: 'Add “{query}”',
  done: 'Done',
  empty: 'No matches',
  loading: 'Loading…',
  more: '+{count}',
  remove: 'Remove {label}',
  reorder: '{label}, position {position} of {count}',
  search: 'Search options',
  searchPlaceholder: 'Search…',
  trigger: 'Show options',
};

/**
 * The words `multi-select` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const multiSelectMessages: MessageFamily<'multiSelect', MultiSelectMessages> = {
  name: 'multiSelect',
  base: en,
};
