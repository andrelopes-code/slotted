import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `field` writes on its own. */
export interface FieldMessages {
  readonly help: Message;
  readonly optional: Message;
  readonly required: Message;
}

export const en: FieldMessages = {
  help: 'More information',
  optional: '(optional)',
  required: '(required)',
};

/**
 * The words `field` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const fieldMessages: MessageFamily<'field', FieldMessages> = { name: 'field', base: en };
