import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '@slotted/react/description-list';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const COLUMNS = [
  { columns: 1, label: 'One column' },
  { columns: 2, label: 'Two columns' },
  { columns: 3, label: 'Three columns' },
] as const;

const PAIRS = [
  { term: 'Warehouse', value: 'Rotterdam DC' },
  { term: 'Zone', value: 'Cold storage' },
  { term: 'Picker', value: 'Imani Okafor' },
  { term: 'Wave', value: '2026-03-W11' },
  { term: 'Dock', value: 'Dock 4' },
  { term: 'Priority', value: 'Standard' },
];

export default function DescriptionListColumnsExample() {
  return (
    <Stack gap={6}>
      {COLUMNS.map(({ columns, label }) => (
        <Stack key={columns} gap={2}>
          <Text size="sm" tone="muted">
            {label}
          </Text>
          <DescriptionList columns={columns} termWidth="8rem">
            {PAIRS.map(({ term, value }) => (
              <DescriptionListItem key={term}>
                <DescriptionListTerm>{term}</DescriptionListTerm>
                <DescriptionListDescription>{value}</DescriptionListDescription>
              </DescriptionListItem>
            ))}
          </DescriptionList>
        </Stack>
      ))}
    </Stack>
  );
}
