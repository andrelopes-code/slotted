import { Inline } from '@slotted/react/inline';
import {
  Listbox,
  ListboxEmpty,
  ListboxIndicator,
  ListboxLabel,
  ListboxOption,
} from '@slotted/react/listbox';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const CARRIERS = ['UPS Ground', 'FedEx Express', 'DHL Parcel'];

export default function ListboxStates() {
  return (
    <Inline gap={4} align="start">
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          disabled
        </Text>
        <Listbox aria-label="Carrier, disabled" disabled defaultValue="UPS Ground">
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
          readOnly
        </Text>
        <Listbox aria-label="Carrier, read only" readOnly defaultValue="FedEx Express">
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
          required, invalid
        </Text>
        <Listbox aria-label="Carrier, required" required invalid>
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
          empty
        </Text>
        <Listbox aria-label="Carrier, no match">
          <ListboxEmpty>No carrier matches that name.</ListboxEmpty>
        </Listbox>
      </Stack>
    </Inline>
  );
}
