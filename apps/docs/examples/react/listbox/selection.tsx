import { Inline } from '@slotted/react/inline';
import { Listbox, ListboxIndicator, ListboxLabel, ListboxOption } from '@slotted/react/listbox';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const CARRIERS = ['UPS Ground', 'FedEx Express', 'DHL Parcel', 'USPS Priority'];

export default function ListboxSelection() {
  return (
    <Inline gap={4} align="start">
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          none
        </Text>
        <Listbox aria-label="Carriers, no selection" selectionMode="none">
          {CARRIERS.map((carrier) => (
            <ListboxOption key={carrier} value={carrier}>
              <ListboxIndicator />
              <ListboxLabel>{carrier}</ListboxLabel>
            </ListboxOption>
          ))}
        </Listbox>
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          single
        </Text>
        <Listbox aria-label="Carriers, one choice" defaultValue="FedEx Express">
          {CARRIERS.map((carrier) => (
            <ListboxOption key={carrier} value={carrier}>
              <ListboxIndicator />
              <ListboxLabel>{carrier}</ListboxLabel>
            </ListboxOption>
          ))}
        </Listbox>
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          multiple
        </Text>
        <Listbox
          aria-label="Carriers, several choices"
          selectionMode="multiple"
          defaultValue={['UPS Ground', 'DHL Parcel']}
        >
          {CARRIERS.map((carrier) => (
            <ListboxOption key={carrier} value={carrier}>
              <ListboxIndicator />
              <ListboxLabel>{carrier}</ListboxLabel>
            </ListboxOption>
          ))}
        </Listbox>
      </Stack>
    </Inline>
  );
}
