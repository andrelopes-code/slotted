import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimeRangePicker } from '@slotted/react/time-range-picker';
import { plainTime } from '@slotted/core/date';

const NOW = plainTime(8, 20);
const BOOKING = { start: plainTime(9), end: plainTime(11, 45) };

export default function TimeRangePickerStates() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Disabled</FieldLabel>
        <TimeRangePicker defaultValue={BOOKING} disabled hourCycle={24} referenceTime={NOW} />
      </Field>
      <Field>
        <FieldLabel>Read only</FieldLabel>
        <TimeRangePicker defaultValue={BOOKING} hourCycle={24} readOnly referenceTime={NOW} />
      </Field>
      <Field>
        <FieldLabel>Invalid</FieldLabel>
        <TimeRangePicker defaultValue={BOOKING} hourCycle={24} invalid referenceTime={NOW} />
      </Field>
      <Field>
        <FieldLabel>Reversed</FieldLabel>
        <TimeRangePicker
          defaultValue={{ start: plainTime(14), end: plainTime(9) }}
          hourCycle={24}
          referenceTime={NOW}
        />
        <FieldDescription>The end is before the start, so the picker is invalid.</FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Required</FieldLabel>
        <TimeRangePicker hourCycle={24} referenceTime={NOW} required />
      </Field>
      <Field>
        <FieldLabel>Clearable</FieldLabel>
        <TimeRangePicker clearable defaultValue={BOOKING} hourCycle={24} referenceTime={NOW} />
      </Field>
    </Stack>
  );
}
