import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `loading-overlay` writes on its own. */
export interface LoadingOverlayMessages {
  /** The accessible name when the instance gives none. */
  readonly label: Message;
  readonly cancel: Message;
}

export const en: LoadingOverlayMessages = {
  label: 'Loading…',
  cancel: 'Cancel',
};

/**
 * The words `loading-overlay` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const loadingOverlayMessages: MessageFamily<'loadingOverlay', LoadingOverlayMessages> = {
  name: 'loadingOverlay',
  base: en,
};
