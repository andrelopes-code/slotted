import { useState } from 'react';
import { Button } from '@slotted/react/button';
import { ColorField } from '@slotted/react/color-picker';
import { Field, FieldLabel } from '@slotted/react/field';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function ColorPickerOpenExample() {
  const [open, setOpen] = useState(false);

  return (
    <Stack gap={4}>
      <Field>
        <FieldLabel>Highlight color</FieldLabel>
        <ColorField defaultValue="#7C3AED" onOpenChange={setOpen} open={open} />
      </Field>
      <Inline align="center" gap={3}>
        <Button onClick={() => setOpen(true)} tone="secondary" variant="outline">
          Open the panel
        </Button>
        <Text size="sm" tone="muted">
          The panel is {open ? 'open' : 'closed'}.
        </Text>
      </Inline>
    </Stack>
  );
}
