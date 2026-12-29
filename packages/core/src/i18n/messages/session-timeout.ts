import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `session-timeout` writes on its own. */
export interface SessionTimeoutMessages {
  /** The title of the warning. */
  readonly title: Message;
  /** Why the warning appears and what happens at zero. */
  readonly description: Message;
  /** The name of the countdown. */
  readonly timeLeft: Message;
  /** The caption under the digits of the dial. */
  readonly remaining: Message;
  /** The button that keeps the session. */
  readonly stay: Message;
  /** The button that ends the session now. */
  readonly signOut: Message;
  /** The renewal failed; the countdown goes on. */
  readonly extendFailed: Message;
  /** What a screen reader hears every 30 seconds of the warning: "Signing out in 1 min 30 sec". */
  readonly announcement: Message<{ duration: string }>;
}

export const en: SessionTimeoutMessages = {
  title: 'Your session is about to end',
  description: 'You have been inactive. For your security, you will be signed out.',
  timeLeft: 'Time until sign-out',
  remaining: 'Remaining',
  stay: 'Stay signed in',
  signOut: 'Sign out',
  extendFailed: 'Your session could not be renewed. Try again.',
  announcement: 'Signing out in {duration}',
};

/**
 * The words `session-timeout` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const sessionTimeoutMessages: MessageFamily<'sessionTimeout', SessionTimeoutMessages> = {
  name: 'sessionTimeout',
  base: en,
};
