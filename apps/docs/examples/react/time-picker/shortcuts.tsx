import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimePicker } from '@slotted/react/time-picker';
import { plainTime } from '@slotted/core/date';

const NOW = plainTime(10, 20);
const SHIFTS = [
  { label: 'Start of shift', value: plainTime(8) },
  { label: 'Lunch', value: plainTime(12) },
  { label: 'Close of business', value: () => plainTime(17, 30) },
];

export default function TimePickerShortcuts() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Shift change</FieldLabel>
        <TimePicker defaultValue={plainTime(14, 30)} presets={SHIFTS} referenceTime={NOW} />
      </Field>
      <Field>
        <FieldLabel>Courier pickup</FieldLabel>
        <TimePicker offsets={[900, 3600]} referenceTime={NOW} />
      </Field>
    </Stack>
  );
}
