import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { Slider } from '@slotted/react/slider';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function SliderForm() {
  const [submitted, setSubmitted] = useState<string | null>(null);

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const entries = [...new FormData(event.currentTarget).entries()];
    setSubmitted(entries.map(([name, value]) => `${name} ${String(value)}`).join(', '));
  };

  return (
    <form onSubmit={submit} onReset={() => setSubmitted(null)}>
      <Stack gap={5}>
        <Field>
          <FieldLabel>Reorder point</FieldLabel>
          <Slider defaultValue={120} max={500} name="reorderPoint" step={10} />
        </Field>
        <Field>
          <FieldLabel>Order value band</FieldLabel>
          <Slider
            defaultValue={[240, 780]}
            max={1000}
            name="orderValue"
            step={10}
            thumbLabels={['Minimum order value', 'Maximum order value']}
          />
        </Field>
        <Inline gap={3} align="center">
          <Button type="submit">Save</Button>
          <Button type="reset" tone="secondary" variant="outline">
            Reset
          </Button>
        </Inline>
        {submitted && (
          <Text size="sm" tone="muted">
            Submitted {submitted}
          </Text>
        )}
      </Stack>
    </form>
  );
}
