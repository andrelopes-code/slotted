import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimePicker } from '@slotted/react/time-picker';
import { plainTime } from '@slotted/core/date';

const NOW = plainTime(10, 20);
const PICKUP = plainTime(14, 30);

export default function TimePickerStates() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Disabled</FieldLabel>
        <TimePicker defaultValue={PICKUP} disabled referenceTime={NOW} />
      </Field>
      <Field>
        <FieldLabel>Read only</FieldLabel>
        <TimePicker defaultValue={PICKUP} readOnly referenceTime={NOW} />
      </Field>
      <Field>
        <FieldLabel>Invalid</FieldLabel>
        <TimePicker defaultValue={PICKUP} invalid referenceTime={NOW} />
      </Field>
      <Field>
        <FieldLabel>Required</FieldLabel>
        <TimePicker referenceTime={NOW} required />
      </Field>
    </Stack>
  );
}
