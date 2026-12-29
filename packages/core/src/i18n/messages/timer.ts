import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `timer` writes on its own. */
export interface TimerMessages {
  /** What is left, in words: "4 min 12 sec left". */
  readonly left: Message<{ duration: string }>;
  /** How late a deadline is, in words: "12 min overdue". */
  readonly overdue: Message<{ duration: string }>;
  /** The end of a countdown. */
  readonly ended: Message;
  /** What a screen reader hears at a threshold and at the end: "Reply due: 5 min left". */
  readonly announcement: Message<{ label: string; status: string }>;
}

export const en: TimerMessages = {
  left: '{duration} left',
  overdue: '{duration} overdue',
  ended: 'Time is up',
  announcement: '{label}: {status}',
};

/**
 * The words `timer` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const timerMessages: MessageFamily<'timer', TimerMessages> = {
  name: 'timer',
  base: en,
};
