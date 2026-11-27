import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimePicker } from '@slotted/react/time-picker';
import { plainTime } from '@slotted/core/date';
import type { PlainTime } from '@slotted/core/date';

const NOW = plainTime(10, 20);
const isLunch = (time: PlainTime) => time.hour === 12;

export default function TimePickerLimits() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Receiving hours</FieldLabel>
        <TimePicker
          defaultValue={plainTime(14, 30)}
          hourCycle={24}
          max={plainTime(18)}
          min={plainTime(8)}
          referenceTime={NOW}
        />
        <FieldDescription>The dock receives from 08:00 to 18:00.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Late delivery</FieldLabel>
        <TimePicker
          defaultValue={plainTime(19, 30)}
          hourCycle={24}
          max={plainTime(18)}
          min={plainTime(8)}
          referenceTime={NOW}
        />
        <FieldDescription>
          19:30 is after the last receiving time, so the picker is invalid.
        </FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Pickup time</FieldLabel>
        <TimePicker
          defaultValue={plainTime(14, 30)}
          hourCycle={24}
          isTimeUnavailable={isLunch}
          referenceTime={NOW}
        />
        <FieldDescription>The dock is closed from 12:00 to 12:59.</FieldDescription>
      </Field>
    </Stack>
  );
}
