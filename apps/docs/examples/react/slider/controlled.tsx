import { useState } from 'react';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Slider } from '@slotted/react/slider';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const PERCENT = { style: 'unit', unit: 'percent' } as const;

export default function SliderControlled() {
  const [cap, setCap] = useState(10);
  const [saved, setSaved] = useState(10);

  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Discount cap</FieldLabel>
        <Slider
          format={PERCENT}
          max={50}
          onValueChange={(value, request) => {
            if (Number(value) > 30) {
              request.cancel();
              return;
            }
            setCap(Number(value));
          }}
          onValueCommit={(value) => setSaved(Number(value))}
          value={cap}
        />
        <FieldDescription>A cap above 30% needs a manager.</FieldDescription>
      </Field>
      <Text size="sm" tone="muted">
        Saved cap: {saved}%
      </Text>
    </Stack>
  );
}
