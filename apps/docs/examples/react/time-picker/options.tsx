import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimePicker } from '@slotted/react/time-picker';
import { plainTime } from '@slotted/core/date';
import type { PlainTime } from '@slotted/core/date';

const NOW = plainTime(10, 20);
const APPOINTMENTS = [
  plainTime(8, 40),
  plainTime(9, 20),
  plainTime(10, 10),
  plainTime(13, 45),
  plainTime(15, 20),
  plainTime(18, 30),
];
const isBooked = (time: PlainTime) => time.hour === 10;

export default function TimePickerOptions() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Receiving appointment</FieldLabel>
        <TimePicker defaultValue={plainTime(13, 45)} options={APPOINTMENTS} referenceTime={NOW} />
      </Field>
      <Field>
        <FieldLabel>Receiving appointment, with status</FieldLabel>
        <TimePicker
          defaultValue={plainTime(13, 45)}
          isTimeUnavailable={isBooked}
          options={APPOINTMENTS}
          referenceTime={NOW}
          renderSlot={(slot) => (slot.unavailable ? `${slot.label} booked` : slot.label)}
        />
      </Field>
    </Stack>
  );
}
