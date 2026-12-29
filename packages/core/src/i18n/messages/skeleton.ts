import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `skeleton` writes on its own. */
export interface SkeletonMessages {
  /** The accessible name when the instance gives none. */
  readonly label: Message;
}

export const en: SkeletonMessages = {
  label: 'Loading…',
};

/**
 * The words `skeleton` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const skeletonMessages: MessageFamily<'skeleton', SkeletonMessages> = {
  name: 'skeleton',
  base: en,
};
