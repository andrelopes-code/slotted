import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimePicker } from '@slotted/react/time-picker';
import { plainTime } from '@slotted/core/date';

const NOW = plainTime(10, 20);
const PICKUP = plainTime(14, 30);

export default function TimePickerAppearance() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Small, outline</FieldLabel>
        <TimePicker defaultValue={PICKUP} referenceTime={NOW} size="sm" variant="outline" />
      </Field>
      <Field>
        <FieldLabel>Medium, subtle</FieldLabel>
        <TimePicker defaultValue={PICKUP} referenceTime={NOW} size="md" variant="subtle" />
      </Field>
      <Field>
        <FieldLabel>Large, plain</FieldLabel>
        <TimePicker defaultValue={PICKUP} referenceTime={NOW} size="lg" variant="plain" />
      </Field>
    </Stack>
  );
}
