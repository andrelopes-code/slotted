import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '@slotted/react/description-list';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const LAYOUTS = [
  { layout: 'row', label: 'Row: the value beside its term' },
  { layout: 'stack', label: 'Stack: the value under its term' },
] as const;

const PAIRS = [
  { term: 'Supplier', value: 'Meridian Packaging' },
  { term: 'Lead time', value: '6 days' },
  { term: 'Payment terms', value: 'Net 30' },
];

export default function DescriptionListLayoutExample() {
  return (
    <Stack gap={6}>
      {LAYOUTS.map(({ layout, label }) => (
        <Stack key={layout} gap={2}>
          <Text size="sm" tone="muted">
            {label}
          </Text>
          <DescriptionList layout={layout}>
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
