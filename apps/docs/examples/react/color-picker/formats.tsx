import { useState } from 'react';
import { ColorPicker } from '@slotted/react/color-picker';
import type { ColorFormat } from '@slotted/react/color-picker';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function ColorPickerFormatsExample() {
  const [value, setValue] = useState('#2563EB');
  const [format, setFormat] = useState<ColorFormat>('hex');

  return (
    <Stack gap={4}>
      <ColorPicker
        format={format}
        onFormatChange={setFormat}
        onValueChange={setValue}
        value={value}
      />
      <Text size="sm" tone="muted">
        Header background in {format}: {value}
      </Text>
    </Stack>
  );
}
