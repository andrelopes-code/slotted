import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import { TimeField } from '@slotted/react/time-field';

export default function TimeFieldRelative() {
  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Driver arrives</FieldLabel>
        <TimeField hourCycle={24} referenceTime={{ hour: 14, minute: 40, second: 0 }} />
        <FieldDescription>
          Press + on a segment and type 40m: the preview reads 15:20 before Enter commits it.
        </FieldDescription>
      </Field>
      <Field>
        <FieldLabel>Cutoff for same-day dispatch</FieldLabel>
        <TimeField
          hourCycle={24}
          referenceTime={{ hour: 14, minute: 40, second: 0 }}
          relative={false}
        />
        <FieldDescription>Relative entry is off: +, - and = do nothing.</FieldDescription>
      </Field>
    </Stack>
  );
}
