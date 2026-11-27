import { DateTimeField } from '@slotted/react/datetime-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

const SLOT = plainDateTime(plainDate(2026, 9, 30), plainTime(14, 30));

export default function DateTimeFieldLocale() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Brazil, pt-BR</FieldLabel>
        <DateTimeField defaultValue={SLOT} locale="pt-BR" />
      </Field>
      <Field>
        <FieldLabel>United States, en-US</FieldLabel>
        <DateTimeField defaultValue={SLOT} locale="en-US" />
      </Field>
      <Field>
        <FieldLabel>France, fr-FR</FieldLabel>
        <DateTimeField defaultValue={SLOT} locale="fr-FR" />
      </Field>
      <Field>
        <FieldLabel>Japan, ja-JP</FieldLabel>
        <DateTimeField defaultValue={SLOT} locale="ja-JP" />
      </Field>
    </Stack>
  );
}
