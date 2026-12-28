import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `tab-bar` writes on its own. */
export interface TabBarMessages {
  /** The last item of the bar and the title of the sheet it opens. */
  readonly more: Message;
  readonly navigation: Message;
}

export const en: TabBarMessages = {
  more: 'More',
  navigation: 'Navigation',
};

export const tabBarMessages: MessageFamily<'tabBar', TabBarMessages> = {
  name: 'tabBar',
  base: en,
};
