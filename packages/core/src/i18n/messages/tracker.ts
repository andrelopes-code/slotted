import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `tracker` writes on its own. */
export interface TrackerMessages {
  /** The word for a block whose item states no detail. */
  readonly success: Message;
  readonly warning: Message;
  readonly danger: Message;
  readonly info: Message;
  readonly unknown: Message;
  /** The name of one block: "Dec 3: Down 12 min". */
  readonly item: Message<{ label: string; status: string }>;
  /** The name of a block that stands for several items: "Dec 1 – Dec 3: Down". */
  readonly group: Message<{ start: string; end: string; status: string }>;
}

export const en: TrackerMessages = {
  success: 'No issues',
  warning: 'Degraded',
  danger: 'Failed',
  info: 'Maintenance',
  unknown: 'No data',
  item: '{label}: {status}',
  group: '{start} – {end}: {status}',
};

/**
 * The words `tracker` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const trackerMessages: MessageFamily<'tracker', TrackerMessages> = {
  name: 'tracker',
  base: en,
};
