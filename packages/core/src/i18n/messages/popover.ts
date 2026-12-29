import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `popover` writes on its own. */
export interface PopoverMessages {
  readonly close: Message;
}

export const en: PopoverMessages = {
  close: 'Close',
};

/**
 * The words `popover` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const popoverMessages: MessageFamily<'popover', PopoverMessages> = {
  name: 'popover',
  base: en,
};
