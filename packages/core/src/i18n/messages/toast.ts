import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `toast` writes on its own. */
export interface ToastMessages {
  readonly close: Message;
  readonly label: Message;
}

export const en: ToastMessages = {
  close: 'Close',
  label: 'Notifications',
};

/**
 * The words `toast` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const toastMessages: MessageFamily<'toast', ToastMessages> = { name: 'toast', base: en };
