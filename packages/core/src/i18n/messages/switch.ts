import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `switch` writes on its own. */
export interface SwitchMessages {
  readonly loading: Message;
}

export const en: SwitchMessages = {
  loading: 'Saving',
};

/**
 * The words `switch` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const switchMessages: MessageFamily<'switch', SwitchMessages> = { name: 'switch', base: en };
