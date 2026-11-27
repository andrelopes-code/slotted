import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimePicker } from '@slotted/react/time-picker';
import { plainTime } from '@slotted/core/date';

const NOW = plainTime(10, 20);

export default function TimePickerStep() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Dock slot</FieldLabel>
        <TimePicker defaultValue={plainTime(14, 30)} referenceTime={NOW} step={300} />
        <FieldDescription>Offers a time every 5 minutes.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Pickup window</FieldLabel>
        <TimePicker
          defaultValue={plainTime(8, 40)}
          hourCycle={24}
          min={plainTime(8, 10)}
          referenceTime={NOW}
          step={1800}
        />
        <FieldDescription>
          Offers 08:10, 08:40, 09:10 and so on, counted from the minimum.
        </FieldDescription>
      </Field>
    </Stack>
  );
}
