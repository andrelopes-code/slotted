import type { InlineEditMessages } from '@slotted/core/i18n';
import type { InlineEditCommit } from '@slotted/core/inline-edit';
import type { ChangeRequest } from '@slotted/core/state';
import type { ComponentPropsWithRef, ReactNode } from 'react';

export type InlineEditSize = 'sm' | 'md' | 'lg';

/**
 * What the editor receives: the draft, the request that changes it, the size
 * of the box, whether a save was refused, and the name and description of the
 * field. Spread it on any control that takes `value` and `onValueChange`; a
 * compound control such as `Select` takes the first four on its root and the
 * name and description on its trigger.
 */
export interface InlineEditField<T = string> {
  readonly value: T;
  readonly onValueChange: (value: T) => void;
  readonly size: InlineEditSize;
  readonly invalid: boolean;
  /** While a save runs. */
  readonly readOnly: boolean;
  readonly 'aria-label': string;
  readonly 'aria-describedby'?: string | undefined;
}

export interface InlineEditProps<T = string> extends Omit<
  ComponentPropsWithRef<'div'>,
  'children' | 'defaultValue' | 'onChange'
> {
  /** What the value is. Names the preview ("Edit <label>") and the editor. */
  label: string;
  /** The editor, drawn while editing: a control given the draft. */
  children: (field: InlineEditField<T>) => ReactNode;
  value?: T | undefined;
  defaultValue?: T | undefined;
  /** Asked once the draft is saved, after `onCommit` settled without a refusal. */
  onValueChange?: ((value: T, request: ChangeRequest<T>) => void) | undefined;
  editing?: boolean | undefined;
  defaultEditing?: boolean | undefined;
  onEditingChange?: ((editing: boolean, request: ChangeRequest<boolean>) => void) | undefined;
  /**
   * Saves the draft. Return nothing to accept it, a message to refuse it with
   * that reason, or a promise of either; a rejection shows the catalog's
   * failure message. The draft stays in the editor until it is accepted.
   */
  onCommit?: InlineEditCommit<T> | undefined;
  /** Told what `onCommit` threw or rejected with, for the application's log. */
  onCommitError?: ((error: unknown) => void) | undefined;
  /** The preview's content for a value. Defaults to the value as text. */
  renderValue?: ((value: T) => ReactNode) | undefined;
  /** The preview's text while the value is empty. Defaults to the catalog's. */
  placeholder?: ReactNode;
  /** Default `md`: the size step of the control the editor draws. */
  size?: InlineEditSize | undefined;
  /** The preview wraps as a textarea does, instead of ending in an ellipsis. */
  multiline?: boolean | undefined;
  /** Default `true`: focus leaving the editor, or a press outside it, saves. */
  commitOnBlur?: boolean | undefined;
  disabled?: boolean | undefined;
  readOnly?: boolean | undefined;
  messages?: Partial<InlineEditMessages> | undefined;
}
