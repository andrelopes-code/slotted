import { Field, FieldLabel } from '@slotted/react/field';
import { Grid } from '@slotted/react/grid';
import { TimePicker } from '@slotted/react/time-picker';
import { plainTime } from '@slotted/core/date';

const NOW = plainTime(10, 20);
const PLACEMENTS = ['bottom-start', 'bottom', 'bottom-end', 'top-start', 'top', 'top-end'] as const;

export default function TimePickerPlacement() {
  return (
    <Grid columns={2} gap={4} minItemWidth="xs">
      {PLACEMENTS.map((placement) => (
        <Field key={placement}>
          <FieldLabel>{placement}</FieldLabel>
          <TimePicker defaultValue={plainTime(14, 30)} placement={placement} referenceTime={NOW} />
        </Field>
      ))}
    </Grid>
  );
}
