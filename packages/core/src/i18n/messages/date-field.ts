import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `date-field` writes on its own. */
export interface DateFieldMessages {
  readonly clear: Message;
  /** Each segment's name, the unit it holds; the placeholder is only drawn. */
  readonly day: Message;
  readonly month: Message;
  readonly year: Message;
  readonly week: Message;
  readonly quarter: Message;
  /**
   * The shape of a week and of a quarter in the field: the literals around
   * the two segments, in the reader's language. `{week}`, `{quarter}` and
   * `{year}` stand where each segment is drawn.
   */
  readonly weekPattern: Message;
  readonly quarterPattern: Message;
  /** A whole week as it is spoken: its number and the days it runs between. */
  readonly weekDescription: Message<{ week: number; range: string }>;
}

export const en: DateFieldMessages = {
  clear: 'Clear',
  day: 'day',
  month: 'month',
  year: 'year',
  week: 'week',
  quarter: 'quarter',
  weekPattern: 'W{week} {year}',
  quarterPattern: 'Q{quarter} {year}',
  weekDescription: 'Week {week}, {range}',
};

/**
 * The words `date-field` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const dateFieldMessages: MessageFamily<'dateField', DateFieldMessages> = {
  name: 'dateField',
  base: en,
};
