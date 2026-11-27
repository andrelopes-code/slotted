import { DateTimeField } from '@slotted/react/datetime-field';
import { Field, FieldLabel } from '@slotted/react/field';
import { Glyph, Icon } from '@slotted/react/icon';
import { Stack } from '@slotted/react/stack';
import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

export default function DateTimeFieldAdornments() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Cutoff</FieldLabel>
        <DateTimeField
          defaultValue={plainDateTime(plainDate(2026, 9, 30), plainTime(17, 0))}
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
        <DateTimeField
          defaultValue={plainDateTime(plainDate(2026, 10, 5), plainTime(9, 0))}
          end="Central time"
          locale="en-US"
        />
      </Field>
      <Field>
        <FieldLabel>Statement closes</FieldLabel>
        <DateTimeField
          defaultValue={plainDateTime(plainDate(2026, 10, 31), plainTime(23, 59))}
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
