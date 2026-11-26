import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimeField } from '@slotted/react/time-field';

export default function TimeFieldBounds() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Store pickup</FieldLabel>
        <TimeField
          defaultValue={{ hour: 10, minute: 0, second: 0 }}
          max={{ hour: 18, minute: 0, second: 0 }}
          min={{ hour: 9, minute: 0, second: 0 }}
        />
        <FieldDescription>Open from 9:00 AM to 6:00 PM.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Store pickup, after closing</FieldLabel>
        <TimeField
          defaultValue={{ hour: 20, minute: 0, second: 0 }}
          max={{ hour: 18, minute: 0, second: 0 }}
          min={{ hour: 9, minute: 0, second: 0 }}
        />
      </Field>
      <Field>
        <FieldLabel>Dock appointment</FieldLabel>
        <TimeField
          defaultValue={{ hour: 12, minute: 30, second: 0 }}
          isTimeUnavailable={(time) => time.hour === 12}
        />
        <FieldDescription>The dock is closed from 12:00 PM to 12:59 PM.</FieldDescription>
      </Field>
    </Stack>
  );
}
