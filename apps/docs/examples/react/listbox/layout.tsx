import { Inline } from '@slotted/react/inline';
import { Listbox, ListboxIndicator, ListboxLabel, ListboxOption } from '@slotted/react/listbox';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const BOXES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
const STATUSES = ['All', 'Packed', 'Shipped', 'Delivered'];

export default function ListboxLayout() {
  return (
    <Stack gap={5}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          columns
        </Text>
        <Listbox aria-label="Box size" columns={3} selectionMode="multiple" defaultValue={['M']}>
          {BOXES.map((box) => (
            <ListboxOption key={box} value={box}>
              <ListboxIndicator />
              <ListboxLabel>{box}</ListboxLabel>
            </ListboxOption>
          ))}
        </Listbox>
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          orientation
        </Text>
        <Inline>
          <Listbox
            aria-label="Order status"
            orientation="horizontal"
            indicator="none"
            defaultValue="All"
          >
            {STATUSES.map((status) => (
              <ListboxOption key={status} value={status}>
                <ListboxLabel>{status}</ListboxLabel>
              </ListboxOption>
            ))}
          </Listbox>
        </Inline>
      </Stack>
    </Stack>
  );
}
