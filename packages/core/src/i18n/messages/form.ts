import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/**
 * The words a form writes: the error summary's title, the message of each
 * built-in validator, and the dialog that asks before leaving unsaved
 * changes. A validator the application adds names its own message.
 */
export interface FormMessages {
  readonly summaryTitle: Message;
  readonly errors: {
    readonly required: Message;
    readonly email: Message;
    readonly min: Message<{ min: number }>;
    readonly max: Message<{ max: number }>;
    readonly minlength: Message<{ length: number }>;
    readonly maxlength: Message<{ length: number }>;
    readonly pattern: Message;
  };
  readonly leave: {
    readonly title: Message;
    readonly description: Message<{ count: number }>;
    readonly changes: Message;
    readonly change: Message<{ label: string; before: string; after: string }>;
    readonly more: Message<{ count: number }>;
    readonly empty: Message;
    readonly on: Message;
    readonly off: Message;
    readonly secret: Message;
    readonly stay: Message;
    readonly discard: Message;
    readonly save: Message;
    readonly saveFailed: Message;
  };
}

export const en: FormMessages = {
  summaryTitle: 'There is a problem',
  errors: {
    required: 'Please fill in this field.',
    email: 'Please enter an email address.',
    min: 'Please enter a value of {min} or more.',
    max: 'Please enter a value of {max} or less.',
    minlength: 'Please use at least {length, plural, one {# character} other {# characters}}.',
    maxlength: 'Please use {length, plural, one {# character} other {# characters}} or fewer.',
    pattern: 'Please match the requested format.',
  },
  leave: {
    title: 'Leave without saving?',
    description: '{count, plural, one {# change is not saved.} other {# changes are not saved.}}',
    changes: 'Unsaved changes',
    change: '{label}: {before} to {after}',
    more: '{count, plural, one {# more change} other {# more changes}}',
    empty: 'Empty',
    on: 'On',
    off: 'Off',
    secret: 'Changed',
    stay: 'Keep editing',
    discard: 'Discard changes',
    save: 'Save and leave',
    saveFailed: 'The changes could not be saved. Try again.',
  },
};

/**
 * The words `form` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const formMessages: MessageFamily<'form', FormMessages> = { name: 'form', base: en };
