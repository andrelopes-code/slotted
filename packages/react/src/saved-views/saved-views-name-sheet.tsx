import { useState } from 'react';
import type { FormEvent, ReactNode, Ref } from 'react';

import { Button } from '../button';
import {
  Dialog,
  DialogBody,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../dialog';

export interface SavedViewsNameSheetProps {
  readonly bodyRef: Ref<HTMLDivElement>;
  readonly cancel: string;
  /** The name field. */
  readonly field: ReactNode;
  readonly onCancel: () => void;
  readonly onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  readonly open: boolean;
  /** The words of the button that saves the name. */
  readonly submit: string;
  readonly title: string;
}

/**
 * The second sheet a phone names a view in, over the sheet of views: the name
 * field in a sheet of its own, the keyboard under it, and the two actions on
 * the footer every sheet has. A field typed into inside the list's sheet sat
 * under the keyboard, between rows that kept moving.
 *
 * Its title and its button keep their words while the sheet slides away.
 */
export function SavedViewsNameSheet({
  bodyRef,
  cancel,
  field,
  onCancel,
  onSubmit,
  open,
  submit,
  title,
}: SavedViewsNameSheetProps) {
  const [shown, setShown] = useState({ submit, title });

  if (open && (shown.submit !== submit || shown.title !== title)) setShown({ submit, title });

  return (
    <Dialog
      finalFocus={false}
      onOpenChange={(next) => {
        if (!next) onCancel();
      }}
      open={open}
      size="sm"
    >
      <DialogContent>
        <form noValidate onSubmit={onSubmit}>
          <DialogHeader>
            <DialogTitle>{shown.title}</DialogTitle>
          </DialogHeader>

          <DialogBody ref={bodyRef}>{field}</DialogBody>

          <DialogFooter>
            <Button data-cancel="" onClick={onCancel} tone="secondary" variant="ghost">
              {cancel}
            </Button>
            <Button type="submit">{shown.submit}</Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
