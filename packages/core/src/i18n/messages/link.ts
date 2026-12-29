import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `link` writes on its own. */
export interface LinkMessages {
  readonly externalHint: Message;
}

export const en: LinkMessages = {
  externalHint: '(opens in a new tab)',
};

/**
 * The words `link` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const linkMessages: MessageFamily<'link', LinkMessages> = { name: 'link', base: en };
