import { useState } from 'react';

import { Stack } from '@slotted/react/stack';
import { TagsInput } from '@slotted/react/tags-input';
import { Text } from '@slotted/react/typography';

const NAMES: Record<string, string> = {
  'ana.pereira@northwind.example': 'Ana Pereira',
  'wei.zhang@northwind.example': 'Wei Zhang',
  'marcus.okafor@northwind.example': 'Marcus Okafor',
};

export default function TagsInputControlled() {
  const [to, setTo] = useState<readonly string[]>([
    'ana.pereira@northwind.example',
    'marcus.okafor@northwind.example',
  ]);

  return (
    <Stack gap={3}>
      <TagsInput
        aria-label="To"
        formatLabel={(address) => NAMES[address] ?? address}
        onValueChange={setTo}
        type="email"
        value={to}
      />
      <Text size="sm" tone="muted">
        Sent to: {to.join(', ')}
      </Text>
    </Stack>
  );
}
