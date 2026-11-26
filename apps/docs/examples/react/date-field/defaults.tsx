import { DateField, DateFieldDefaultsProvider } from '@slotted/react/date-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { plainDate } from '@slotted/core/date';

export default function DateFieldDefaults() {
  return (
    <DateFieldDefaultsProvider size="sm" variant="subtle">
      <Stack gap={4}>
        <Field>
          <FieldLabel>Opened</FieldLabel>
          <DateField defaultValue={plainDate(2026, 8, 3)} locale="en-US" />
        </Field>
        <Field>
          <FieldLabel>Last updated</FieldLabel>
          <DateField defaultValue={plainDate(2026, 9, 18)} locale="en-US" />
        </Field>
        <Field>
          <FieldLabel>Closes, stated on the control</FieldLabel>
          <DateField
            defaultValue={plainDate(2026, 12, 1)}
            locale="en-US"
            size="lg"
            variant="outline"
          />
        </Field>
      </Stack>
    </DateFieldDefaultsProvider>
  );
}
