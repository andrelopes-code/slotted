import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `date-picker` writes on its own. */
export interface DatePickerMessages {
  /**
   * The trigger's name once a date is chosen: focus returns to the trigger
   * when the surface closes, so the name carries the date (several joined by
   * dashes in a set).
   */
  readonly change: Message<{ date: string }>;
  /** The trigger's name while nothing is chosen. */
  readonly choose: Message;
  /** What the panel says of a date a bound or the predicate refuses. */
  readonly refused: Message;
  /** The name of a chip's remove control in a set of dates. */
  readonly remove: Message<{ date: string }>;
  /** Announced when a date joins a set, with the count the set holds after it. */
  readonly added: Message<{ date: string; count: number }>;
  /** Announced when a date leaves a set, with the count the set holds after it. */
  readonly removed: Message<{ date: string; count: number }>;
  /** The head of a set that has a limit: how many days it holds of how many it may. */
  readonly ofLimit: Message<{ count: number; limit: number }>;
  /** The head's second line once a set holds its limit. */
  readonly limitReached: Message;
}

export const en: DatePickerMessages = {
  change: 'Change date, {date}',
  choose: 'Choose date',
  refused: 'Not an accepted date',
  remove: 'Remove {date}',
  added: '{date} added, {count, plural, one {# date} other {# dates}} chosen',
  removed: '{date} removed, {count, plural, one {# date} other {# dates}} chosen',
  ofLimit: '{count} of {limit, plural, one {# day} other {# days}}',
  limitReached: 'Limit reached',
};

/**
 * The words `date-picker` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const datePickerMessages: MessageFamily<'datePicker', DatePickerMessages> = {
  name: 'datePicker',
  base: en,
};
