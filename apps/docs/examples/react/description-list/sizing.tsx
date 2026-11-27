import {
  DescriptionList,
  DescriptionListDescription,
  DescriptionListItem,
  DescriptionListTerm,
} from '@slotted/react/description-list';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const TOTALS = [
  { term: 'Subtotal', value: '€3,920.00' },
  { term: 'Freight', value: '€210.00' },
  { term: 'VAT (9%)', value: '€371.70' },
  { term: 'Total', value: '€4,501.70' },
];

const SPECS = [
  { term: 'Weight', value: '412 kg' },
  { term: 'Volume', value: '2.4 m³' },
  { term: 'Pallets', value: '3' },
  { term: 'Temperature', value: '2 to 6 °C' },
  { term: 'Hazard class', value: 'None' },
  { term: 'Stackable', value: 'No' },
];

export default function DescriptionListSizingExample() {
  return (
    <Stack gap={6}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          termWidth 8rem, valueAlign end
        </Text>
        <DescriptionList termWidth="8rem" valueAlign="end" variant="ruled">
          {TOTALS.map(({ term, value }) => (
            <DescriptionListItem key={term}>
              <DescriptionListTerm>{term}</DescriptionListTerm>
              <DescriptionListDescription>{value}</DescriptionListDescription>
            </DescriptionListItem>
          ))}
        </DescriptionList>
      </Stack>

      <Stack gap={2}>
        <Text size="sm" tone="muted">
          minColumnWidth sm, three columns
        </Text>
        <DescriptionList columns={3} minColumnWidth="sm" termWidth="6rem">
          {SPECS.map(({ term, value }) => (
            <DescriptionListItem key={term}>
              <DescriptionListTerm>{term}</DescriptionListTerm>
              <DescriptionListDescription>{value}</DescriptionListDescription>
            </DescriptionListItem>
          ))}
        </DescriptionList>
      </Stack>
    </Stack>
  );
}
