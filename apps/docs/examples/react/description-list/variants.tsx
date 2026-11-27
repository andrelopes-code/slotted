import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '@slotted/react/description-list';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const VARIANTS = [
  { variant: 'plain', label: 'Plain: no box, for inside a card' },
  { variant: 'ruled', label: 'Ruled: a rule under every pair' },
  { variant: 'framed', label: 'Framed: an outer frame and a tinted term cell' },
] as const;

const PAIRS = [
  { term: 'Invoice', value: 'INV-2026-0318' },
  { term: 'Issued', value: '3 March 2026' },
  { term: 'Due', value: '2 April 2026' },
];

export default function DescriptionListVariantsExample() {
  return (
    <Stack gap={6}>
      {VARIANTS.map(({ variant, label }) => (
        <Stack key={variant} gap={2}>
          <Text size="sm" tone="muted">
            {label}
          </Text>
          <DescriptionList variant={variant}>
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
