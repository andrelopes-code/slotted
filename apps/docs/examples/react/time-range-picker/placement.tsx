import { Field, FieldLabel } from '@slotted/react/field';
import { Grid } from '@slotted/react/grid';
import { TimeRangePicker } from '@slotted/react/time-range-picker';
import { plainTime } from '@slotted/core/date';

const NOW = plainTime(8, 20);
const BOOKING = { start: plainTime(9), end: plainTime(11, 45) };
const PLACEMENTS = ['bottom-start', 'bottom', 'bottom-end', 'top-start', 'top', 'top-end'] as const;

export default function TimeRangePickerPlacement() {
  return (
    <Grid columns={2} gap={4} minItemWidth="xs">
      {PLACEMENTS.map((placement) => (
        <Field key={placement}>
          <FieldLabel>{placement}</FieldLabel>
          <TimeRangePicker
            defaultValue={BOOKING}
            hourCycle={24}
            placement={placement}
            referenceTime={NOW}
          />
        </Field>
      ))}
    </Grid>
  );
}
