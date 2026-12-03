import type { FamilyTranslator, SavedViewsMessages } from '@slotted/core/i18n';

import { Field, FieldError, FieldLabel } from '../field';
import { TextField } from '../text-field';

export interface SavedViewsNameFieldProps {
  readonly draft: string;
  /** Why the name was refused, or `null` while it stands. */
  readonly error: 'empty' | 'duplicate' | null;
  readonly onDraft: (value: string) => void;
  readonly t: FamilyTranslator<SavedViewsMessages>;
}

/** The name of a view being saved or renamed, with the reason it is refused. */
export function SavedViewsNameField({ draft, error, onDraft, t }: SavedViewsNameFieldProps) {
  const invalid = error !== null;

  return (
    <Field invalid={invalid} size="sm">
      <FieldLabel>{t('name')}</FieldLabel>
      <TextField autoComplete="off" onValueChange={onDraft} size="sm" value={draft} />
      {invalid && <FieldError>{error === 'empty' ? t('empty') : t('duplicate')}</FieldError>}
    </Field>
  );
}
