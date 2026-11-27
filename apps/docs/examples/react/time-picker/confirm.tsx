import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimePicker } from '@slotted/react/time-picker';
import { plainTime } from '@slotted/core/date';

const NOW = plainTime(10, 20);

export default function TimePickerConfirm() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Cutoff for same-day shipping</FieldLabel>
        <TimePicker
          defaultValue={plainTime(14, 30)}
          footer="Orders after the cutoff ship tomorrow"
          referenceTime={NOW}
        />
      </Field>
      <Field>
        <FieldLabel>Pickup time</FieldLabel>
        <TimePicker confirm={false} defaultValue={plainTime(14, 30)} referenceTime={NOW} />
      </Field>
    </Stack>
  );
}
