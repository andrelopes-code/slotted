import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `fab` writes on its own. */
export interface FabMessages {
  /** The name of the button that takes the reader to the top. */
  readonly backToTop: Message;
  /** Announced as a progress reaches its end. */
  readonly complete: Message;
  /** Announced as the button starts to wait. */
  readonly loading: Message;
  /** Announced at every quarter of a progress. */
  readonly progress: Message;
}

export const en: FabMessages = {
  backToTop: 'Back to top',
  complete: 'Done',
  loading: 'Loading',
  progress: '{percent}% done',
};

/**
 * The words `fab` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const fabMessages: MessageFamily<'fab', FabMessages> = {
  name: 'fab',
  base: en,
};
