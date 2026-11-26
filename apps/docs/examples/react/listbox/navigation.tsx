import { Inline } from '@slotted/react/inline';
import {
  Listbox,
  ListboxIndicator,
  ListboxLabel,
  ListboxMeta,
  ListboxOption,
} from '@slotted/react/listbox';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const AIRPORTS = [
  { iata: 'ORD', city: 'Chicago' },
  { iata: 'MEM', city: 'Memphis' },
  { iata: 'SDF', city: 'Louisville' },
  { iata: 'RNO', city: 'Reno' },
];

export default function ListboxNavigation() {
  return (
    <Inline gap={4} align="start">
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          loop, selectOnFocus
        </Text>
        <Listbox aria-label="Air hub" loop selectOnFocus disallowEmptySelection defaultValue="MEM">
          {AIRPORTS.map((airport) => (
            <ListboxOption key={airport.iata} value={airport.iata} textValue={airport.city}>
              <ListboxIndicator />
              <ListboxLabel>{airport.city}</ListboxLabel>
              <ListboxMeta>{airport.iata}</ListboxMeta>
            </ListboxOption>
          ))}
        </Listbox>
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          navigateDisabled
        </Text>
        <Listbox aria-label="Air hub, one closed" navigateDisabled typeahead={false}>
          {AIRPORTS.map((airport) => (
            <ListboxOption
              key={airport.iata}
              value={airport.iata}
              disabled={airport.iata === 'SDF'}
            >
              <ListboxIndicator />
              <ListboxLabel>{airport.city}</ListboxLabel>
              <ListboxMeta>{airport.iata}</ListboxMeta>
            </ListboxOption>
          ))}
        </Listbox>
      </Stack>
    </Inline>
  );
}
