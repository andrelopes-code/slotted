import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `button` writes on its own. */
export interface ButtonMessages {
  readonly loading: Message;
}

export const en: ButtonMessages = {
  loading: 'Loading',
};

/**
 * The words `button` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const buttonMessages: MessageFamily<'button', ButtonMessages> = { name: 'button', base: en };
