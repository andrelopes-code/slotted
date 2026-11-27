import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimePicker } from '@slotted/react/time-picker';
import { plainTime } from '@slotted/core/date';

const NOW = plainTime(10, 20);

export default function TimePickerFormat() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Dock opens</FieldLabel>
        <TimePicker
          defaultValue={plainTime(6)}
          granularity="hour"
          hourCycle={24}
          referenceTime={NOW}
        />
      </Field>
      <Field>
        <FieldLabel>Truck arrival</FieldLabel>
        <TimePicker defaultValue={plainTime(14, 30)} hourCycle={12} referenceTime={NOW} />
      </Field>
      <Field>
        <FieldLabel>Scanner timestamp</FieldLabel>
        <TimePicker
          defaultValue={plainTime(14, 30, 15)}
          granularity="second"
          hourCycle={24}
          referenceTime={NOW}
          step={5}
        />
      </Field>
    </Stack>
  );
}
