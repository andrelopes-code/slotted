import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `toolbar` writes on its own. */
export interface ToolbarMessages {
  /** The overflow control's name: how many units it holds. */
  readonly more: Message<{ count: number }>;
}

export const en: ToolbarMessages = {
  more: '{count, plural, one {# more action} other {# more actions}}',
};

/**
 * The words `toolbar` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const toolbarMessages: MessageFamily<'toolbar', ToolbarMessages> = {
  name: 'toolbar',
  base: en,
};
