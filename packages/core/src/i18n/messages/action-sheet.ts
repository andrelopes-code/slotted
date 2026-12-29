import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `action-sheet` writes on its own. */
export interface ActionSheetMessages {
  readonly cancel: Message;
}

export const en: ActionSheetMessages = {
  cancel: 'Cancel',
};

/**
 * The words `action-sheet` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const actionSheetMessages: MessageFamily<'actionSheet', ActionSheetMessages> = {
  name: 'actionSheet',
  base: en,
};
