import { DateField } from '@slotted/react/date-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Glyph, Icon } from '@slotted/react/icon';
import { Stack } from '@slotted/react/stack';
import { plainDate } from '@slotted/core/date';

export default function DateFieldAdornments() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Cut-off date</FieldLabel>
        <DateField
          defaultValue={plainDate(2026, 9, 30)}
          locale="en-US"
          start={
            <Icon>
              <Glyph name="calendar" />
            </Icon>
          }
        />
      </Field>
      <Field>
        <FieldLabel>Pickup window opens</FieldLabel>
        <DateField defaultValue={plainDate(2026, 10, 5)} end="Central time" locale="en-US" />
      </Field>
      <Field>
        <FieldLabel>Statement closes</FieldLabel>
        <DateField
          defaultValue={plainDate(2026, 10, 31)}
          end="UTC-5"
          locale="en-US"
          start={
            <Icon>
              <Glyph name="calendar" />
            </Icon>
          }
        />
      </Field>
    </Stack>
  );
}
