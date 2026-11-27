import { Field, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimeRangePicker } from '@slotted/react/time-range-picker';
import { plainTime } from '@slotted/core/date';

const NOW = plainTime(8, 20);
const BOOKING = { start: plainTime(9), end: plainTime(11, 45) };

export default function TimeRangePickerAppearance() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Small, outline</FieldLabel>
        <TimeRangePicker
          defaultValue={BOOKING}
          hourCycle={24}
          referenceTime={NOW}
          size="sm"
          variant="outline"
        />
      </Field>
      <Field>
        <FieldLabel>Medium, subtle</FieldLabel>
        <TimeRangePicker
          defaultValue={BOOKING}
          hourCycle={24}
          referenceTime={NOW}
          size="md"
          variant="subtle"
        />
      </Field>
      <Field>
        <FieldLabel>Large, plain</FieldLabel>
        <TimeRangePicker
          defaultValue={BOOKING}
          hourCycle={24}
          referenceTime={NOW}
          size="lg"
          variant="plain"
        />
      </Field>
    </Stack>
  );
}
