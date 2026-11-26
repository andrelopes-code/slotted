import { Inline } from '@slotted/react/inline';
import { Listbox, ListboxIndicator, ListboxLabel, ListboxOption } from '@slotted/react/listbox';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const FILES = [
  'inventory-q3.xlsx',
  'reorder-points.csv',
  'supplier-terms.pdf',
  'carrier-rates.xlsx',
];

export default function ListboxBehavior() {
  return (
    <Inline gap={4} align="start">
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          toggle
        </Text>
        <Listbox
          aria-label="Files, toggle"
          selectionMode="multiple"
          defaultValue={['inventory-q3.xlsx']}
        >
          {FILES.map((file) => (
            <ListboxOption key={file} value={file}>
              <ListboxIndicator />
              <ListboxLabel>{file}</ListboxLabel>
            </ListboxOption>
          ))}
        </Listbox>
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          replace
        </Text>
        <Listbox
          aria-label="Files, replace"
          selectionMode="multiple"
          selectionBehavior="replace"
          disallowEmptySelection
          defaultValue={['inventory-q3.xlsx']}
        >
          {FILES.map((file) => (
            <ListboxOption key={file} value={file}>
              <ListboxLabel>{file}</ListboxLabel>
            </ListboxOption>
          ))}
        </Listbox>
      </Stack>
    </Inline>
  );
}
