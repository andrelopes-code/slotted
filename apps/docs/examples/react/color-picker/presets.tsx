import { useState } from 'react';
import { ColorPicker } from '@slotted/react/color-picker';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const statusColors = ['#0F172A', '#DC2626', '#F59E0B', '#16A34A', '#2563EB', '#7C3AED'];

export default function ColorPickerPresetsExample() {
  const [value, setValue] = useState('#F59E0B');

  return (
    <Stack gap={4}>
      <ColorPicker onValueChange={setValue} presets={statusColors} value={value} />
      <Text size="sm" tone="muted">
        Label color for the &quot;Delayed&quot; status: {value}
      </Text>
    </Stack>
  );
}
