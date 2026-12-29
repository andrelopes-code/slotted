import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `side-navigation` writes on its own. */
export interface SideNavigationMessages {
  readonly navigation: Message;
}

export const en: SideNavigationMessages = {
  navigation: 'Navigation',
};

/**
 * The words `side-navigation` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const sideNavigationMessages: MessageFamily<'sideNavigation', SideNavigationMessages> = {
  name: 'sideNavigation',
  base: en,
};
