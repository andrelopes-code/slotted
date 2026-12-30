import { runSave } from '@slotted/core/inline-edit';
import type { InlineEditCommit } from '@slotted/core/inline-edit';
import type { ChangeReason, ChangeRequest } from '@slotted/core/state';
import { useRef, useState } from 'react';

import { requestChange } from './request-change';
import { useInlineEditWiring } from './use-inline-edit-wiring';

type Reason = Extract<ChangeReason, 'keyboard' | 'pointer' | 'escape' | 'blur'>;

interface UseInlineEditOptions<T> {
  root: HTMLDivElement | null;
  editor: HTMLDivElement | null;
  value: T | undefined;
  defaultValue: T | undefined;
  onValueChange: ((value: T, request: ChangeRequest<T>) => void) | undefined;
  editing: boolean | undefined;
  defaultEditing: boolean | undefined;
  onEditingChange: ((editing: boolean, request: ChangeRequest<boolean>) => void) | undefined;
  onCommit: InlineEditCommit<T> | undefined;
  onCommitError: ((error: unknown) => void) | undefined;
  commitOnBlur: boolean;
  failed: string;
}

/** The saved value, the editing mode, the draft and the save in flight. */
export function useInlineEdit<T>(options: UseInlineEditOptions<T>) {
  const [ownValue, setOwnValue] = useState(options.defaultValue);
  const [ownEditing, setOwnEditing] = useState(options.defaultEditing ?? false);
  const [draft, setDraft] = useState(options.value ?? options.defaultValue);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const pending = useRef<AbortController | null>(null);
  const returnFocus = useRef(false);

  const value = (options.value !== undefined ? options.value : ownValue) as T;
  const editing = options.editing ?? ownEditing;

  const requestEditing = (next: boolean, reason: Reason, source?: unknown) =>
    requestChange(
      {
        controlled: options.editing,
        own: ownEditing,
        onChange: options.onEditingChange,
        setOwn: setOwnEditing,
      },
      next,
      reason,
      source,
    );

  function open(reason: Reason, source?: unknown) {
    setDraft(value);
    setError(null);
    requestEditing(true, reason, source);
  }

  function close(reason: Reason, source?: unknown) {
    pending.current?.abort();
    pending.current = null;
    setBusy(false);
    setError(null);
    returnFocus.current = reason !== 'blur';
    requestEditing(false, reason, source);
  }

  /** What is being saved is what the editor shows, so nothing changes it meanwhile. */
  function edit(next: T) {
    if (pending.current === null) setDraft(next);
  }

  async function save(reason: Reason, source?: unknown) {
    if (busy) return;

    const controller = new AbortController();
    pending.current = controller;
    setBusy(true);
    setError(null);
    const refusal = await runSave(options.onCommit, draft as T, {
      signal: controller.signal,
      failed: options.failed,
      onError: (thrown) => options.onCommitError?.(thrown),
    });
    if (controller.signal.aborted) return;

    pending.current = null;
    setBusy(false);

    if (refusal !== null) {
      setError(refusal);

      return;
    }

    const target = {
      controlled: options.value,
      own: ownValue as T,
      onChange: options.onValueChange,
      setOwn: setOwnValue,
    };
    requestChange(target, draft as T, reason, source);
    close(reason, source);
  }

  useInlineEditWiring({
    root: options.root,
    editor: options.editor,
    editing,
    busy,
    commitOnBlur: options.commitOnBlur,
    returnFocus,
    onSave: (reason) => void save(reason),
    onDrop: (reason) => close(reason),
  });

  return { value, editing, draft: draft as T, edit, busy, error, open, close, save };
}
