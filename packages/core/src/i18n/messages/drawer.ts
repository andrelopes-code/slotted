import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `drawer` writes on its own. */
export interface DrawerMessages {
  readonly back: Message;
  readonly close: Message;
}

export const en: DrawerMessages = {
  back: 'Back',
  close: 'Close',
};

/**
 * The words `drawer` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const drawerMessages: MessageFamily<'drawer', DrawerMessages> = { name: 'drawer', base: en };
