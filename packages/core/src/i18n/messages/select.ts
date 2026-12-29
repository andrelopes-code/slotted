import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `select` writes on its own. */
export interface SelectMessages {
  readonly clear: Message;
  readonly count: Message<{ count: number }>;
  /** The footer of a multiple select's sheet: the choices are kept as they are made. */
  readonly done: Message;
  readonly empty: Message;
  readonly loading: Message;
  readonly remove: Message<{ label: string }>;
  readonly search: Message;
  readonly searchPlaceholder: Message;
  readonly summary: Message<{ count: number }>;
}

export const en: SelectMessages = {
  clear: 'Clear selection',
  count: '{count, plural, one {# result} other {# results}}',
  done: 'Done',
  empty: 'No options',
  loading: 'Loading…',
  remove: 'Remove {label}',
  search: 'Search options',
  searchPlaceholder: 'Search…',
  summary: '{count} selected',
};

/**
 * The words `select` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const selectMessages: MessageFamily<'select', SelectMessages> = { name: 'select', base: en };
