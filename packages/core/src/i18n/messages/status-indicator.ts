import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `status-indicator` writes on its own. */
export interface StatusIndicatorMessages {
  readonly danger: Message;
  readonly info: Message;
  readonly neutral: Message;
  readonly success: Message;
  readonly unknown: Message;
  readonly warning: Message;
}

export const en: StatusIndicatorMessages = {
  danger: 'Error',
  info: 'Information',
  neutral: 'Neutral',
  success: 'Success',
  unknown: 'Unknown',
  warning: 'Warning',
};

/**
 * The words `status-indicator` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const statusIndicatorMessages: MessageFamily<'statusIndicator', StatusIndicatorMessages> = {
  name: 'statusIndicator',
  base: en,
};
