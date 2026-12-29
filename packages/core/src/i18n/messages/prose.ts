import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `prose` writes on its own. */
export interface ProseMessages {
  readonly scroll: Message;
}

export const en: ProseMessages = {
  scroll: 'Scrollable content',
};

/**
 * The words `prose` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const proseMessages: MessageFamily<'prose', ProseMessages> = { name: 'prose', base: en };
