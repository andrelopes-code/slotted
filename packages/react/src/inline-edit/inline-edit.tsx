import '@slotted/styles/inline-edit/inline-edit.css';

import { inlineEditMessages } from '@slotted/core/i18n';
import { useCallback, useId, useState } from 'react';

import { useMessages } from '../i18n';
import { InlineEditActions } from './inline-edit-actions';
import { InlineEditPreview } from './inline-edit-preview';
import type { InlineEditField, InlineEditProps } from './inline-edit.types';
import { useInlineEdit } from './use-inline-edit';

/** A value that turns into a field where it stands, and saves on Enter or on leaving it. */
export function InlineEdit<T = string>(props: InlineEditProps<T>) {
  const {
    children,
    commitOnBlur = true,
    defaultEditing,
    defaultValue,
    disabled = false,
    editing,
    label,
    messages,
    multiline = false,
    onCommit,
    onCommitError,
    onEditingChange,
    onValueChange,
    placeholder,
    readOnly = false,
    ref,
    renderValue,
    size = 'md',
    value,
    ...rest
  } = props;
  const t = useMessages(inlineEditMessages, messages);
  const errorId = useId();
  const [root, setRoot] = useState<HTMLDivElement | null>(null);
  const [editor, setEditor] = useState<HTMLDivElement | null>(null);
  const state = useInlineEdit<T>({
    root,
    editor,
    value,
    defaultValue,
    onValueChange,
    editing,
    defaultEditing,
    onEditingChange,
    onCommit,
    onCommitError,
    commitOnBlur,
    failed: t('failed'),
  });

  const open = state.editing && !disabled && !readOnly;
  const field: InlineEditField<T> = {
    value: state.draft,
    onValueChange: state.edit,
    size,
    invalid: state.error !== null,
    readOnly: state.busy,
    'aria-label': label,
    'aria-describedby': state.error === null ? undefined : errorId,
  };

  const attachRoot = useCallback(
    (node: HTMLDivElement | null) => {
      setRoot(node);
      if (typeof ref === 'function') ref(node);
      else if (ref) ref.current = node;
    },
    [ref],
  );

  return (
    <div
      {...rest}
      data-disabled={disabled || undefined}
      data-editing={open || undefined}
      data-invalid={state.error !== null || undefined}
      data-loading={state.busy || undefined}
      data-multiline={multiline || undefined}
      data-part="root"
      data-part-root=""
      data-readonly={readOnly || undefined}
      data-size={size}
      data-ui="inline-edit"
      data-ui-inline-edit=""
      ref={attachRoot}
    >
      {!open && (
        <InlineEditPreview
          disabled={disabled}
          label={label}
          messages={messages}
          onOpen={state.open}
          placeholder={placeholder}
          readOnly={readOnly}
          renderValue={renderValue}
          value={state.value}
        />
      )}

      {open && (
        <div
          aria-busy={state.busy || undefined}
          data-part="editor"
          data-part-editor=""
          ref={setEditor}
        >
          {children(field)}
        </div>
      )}

      {open && (
        <InlineEditActions
          busy={state.busy}
          messages={messages}
          onCancel={(event) => state.close('pointer', event)}
          onConfirm={(event) => void state.save(event.detail === 0 ? 'keyboard' : 'pointer', event)}
        />
      )}

      {open && state.error !== null && (
        <div data-part="error" data-part-error="" id={errorId} role="alert">
          {state.error}
        </div>
      )}
    </div>
  );
}
