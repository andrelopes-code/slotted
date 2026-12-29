import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `inline-edit` writes on its own. */
export interface InlineEditMessages {
  /** The preview button's accessible name, from the field's label. */
  readonly edit: Message<{ label: string }>;
  /** The button that saves the draft. */
  readonly confirm: Message;
  /** The button that drops the draft. */
  readonly cancel: Message;
  /** The preview's text while the value is empty and no placeholder is given. */
  readonly empty: Message;
  /** The error under the editor when saving failed without a message of its own. */
  readonly failed: Message;
}

export const en: InlineEditMessages = {
  edit: 'Edit {label}',
  confirm: 'Save',
  cancel: 'Cancel',
  empty: 'Not set',
  failed: 'Could not save. Try again.',
};

/**
 * The words `inline-edit` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const inlineEditMessages: MessageFamily<'inlineEdit', InlineEditMessages> = {
  name: 'inlineEdit',
  base: en,
};
