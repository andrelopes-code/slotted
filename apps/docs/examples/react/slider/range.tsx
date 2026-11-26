import { useRef } from 'react';
import { Button } from '@slotted/react/button';
import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { Slider } from '@slotted/react/slider';
import type { SliderHandle } from '@slotted/react/slider';
import { Stack } from '@slotted/react/stack';

const USD = { currency: 'USD', maximumFractionDigits: 0, style: 'currency' } as const;

export default function SliderRange() {
  const scale = useRef<SliderHandle>(null);

  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Order value</FieldLabel>
        <Slider
          defaultValue={[240, 780]}
          format={USD}
          handle={scale}
          max={1000}
          minStepsBetween={2}
          step={10}
          thumbLabels={['Minimum order value', 'Maximum order value']}
        />
        <FieldDescription>The thumbs stay at least 20 dollars apart.</FieldDescription>
      </Field>
      <Inline gap={3}>
        <Button tone="secondary" variant="outline" onClick={() => scale.current?.focusThumb(1)}>
          Edit maximum
        </Button>
      </Inline>
    </Stack>
  );
}
