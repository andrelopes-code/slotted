import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `tag` writes on its own. */
export interface TagMessages {
  readonly remove: Message;
}

export const en: TagMessages = {
  remove: 'Remove',
};

/**
 * The words `tag` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const tagMessages: MessageFamily<'tag', TagMessages> = { name: 'tag', base: en };
