import { DateField } from '@slotted/react/date-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { plainDate } from '@slotted/core/date';

export default function DateFieldLocale() {
  const shipped = plainDate(2026, 9, 9);

  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Shipped from Sao Paulo</FieldLabel>
        <DateField defaultValue={shipped} locale="pt-BR" />
      </Field>
      <Field>
        <FieldLabel>Shipped from Chicago</FieldLabel>
        <DateField defaultValue={shipped} locale="en-US" />
      </Field>
      <Field>
        <FieldLabel>Shipped from Hamburg</FieldLabel>
        <DateField defaultValue={shipped} locale="de-DE" />
      </Field>
      <Field>
        <FieldLabel>Shipped from Osaka</FieldLabel>
        <DateField defaultValue={shipped} locale="ja-JP" />
      </Field>
    </Stack>
  );
}
