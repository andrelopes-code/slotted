import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `floating-panel` writes on its own. */
export interface FloatingPanelMessages {
  readonly close: Message;
  readonly move: Message;
}

export const en: FloatingPanelMessages = {
  close: 'Close',
  move: 'Move',
};

/**
 * The words `floating-panel` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const floatingPanelMessages: MessageFamily<'floatingPanel', FloatingPanelMessages> = {
  name: 'floatingPanel',
  base: en,
};
