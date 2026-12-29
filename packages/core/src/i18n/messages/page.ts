import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `page` writes on its own. */
export interface PageMessages {
  readonly footer: Message;
}

export const en: PageMessages = {
  footer: 'Page actions',
};

/**
 * The words `page` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const pageMessages: MessageFamily<'page', PageMessages> = { name: 'page', base: en };
