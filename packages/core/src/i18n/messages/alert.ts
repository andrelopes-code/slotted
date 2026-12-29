import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `alert` writes on its own. */
export interface AlertMessages {
  readonly dismiss: Message;
}

export const en: AlertMessages = {
  dismiss: 'Dismiss',
};

/**
 * The words `alert` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const alertMessages: MessageFamily<'alert', AlertMessages> = { name: 'alert', base: en };
