import { useState } from 'react';
import { Listbox, ListboxIndicator, ListboxLabel, ListboxOption } from '@slotted/react/listbox';
import type { ListboxChangeRequest, ListboxValue } from '@slotted/react/listbox';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const ZONES = ['North dock', 'South dock', 'Cold storage', 'Returns bay'];

export default function ListboxControlled() {
  const [value, setValue] = useState<ListboxValue>(['North dock']);
  const [active, setActive] = useState<string | null>(null);
  const [reason, setReason] = useState('none yet');

  const handleValueChange = (next: ListboxValue, request: ListboxChangeRequest) => {
    setValue(next);
    setReason(request.reason);
  };

  return (
    <Stack gap={4}>
      <Listbox
        aria-label="Receiving zones"
        selectionMode="multiple"
        value={value}
        onValueChange={handleValueChange}
        activeKey={active}
        onActiveKeyChange={setActive}
      >
        {ZONES.map((zone) => (
          <ListboxOption key={zone} value={zone}>
            <ListboxIndicator />
            <ListboxLabel>{zone}</ListboxLabel>
          </ListboxOption>
        ))}
      </Listbox>
      <Stack gap={1}>
        <Text size="sm" tone="muted">
          Chosen: {Array.isArray(value) ? value.join(', ') || 'nothing' : 'nothing'}
        </Text>
        <Text size="sm" tone="muted">
          Highlighted: {active ?? 'nothing'}
        </Text>
        <Text size="sm" tone="muted">
          Last change by: {reason}
        </Text>
      </Stack>
    </Stack>
  );
}
