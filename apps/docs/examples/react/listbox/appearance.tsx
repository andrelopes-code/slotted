import { Card, CardBody, CardHeader } from '@slotted/react/card';
import { Inline } from '@slotted/react/inline';
import { Listbox, ListboxIndicator, ListboxLabel, ListboxOption } from '@slotted/react/listbox';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

const PRIORITIES = ['Standard', 'Expedited', 'Critical'];

export default function ListboxAppearance() {
  return (
    <Stack gap={5}>
      <Inline gap={4} align="start">
        <Stack gap={2}>
          <Text size="sm" tone="muted">
            sm
          </Text>
          <Listbox aria-label="Priority, small" size="sm" defaultValue="Standard">
            {PRIORITIES.map((priority) => (
              <ListboxOption key={priority} value={priority}>
                <ListboxIndicator />
                <ListboxLabel>{priority}</ListboxLabel>
              </ListboxOption>
            ))}
          </Listbox>
        </Stack>
        <Stack gap={2}>
          <Text size="sm" tone="muted">
            md
          </Text>
          <Listbox aria-label="Priority, medium" size="md" defaultValue="Standard">
            {PRIORITIES.map((priority) => (
              <ListboxOption key={priority} value={priority}>
                <ListboxIndicator />
                <ListboxLabel>{priority}</ListboxLabel>
              </ListboxOption>
            ))}
          </Listbox>
        </Stack>
        <Stack gap={2}>
          <Text size="sm" tone="muted">
            lg
          </Text>
          <Listbox aria-label="Priority, large" size="lg" defaultValue="Standard">
            {PRIORITIES.map((priority) => (
              <ListboxOption key={priority} value={priority}>
                <ListboxIndicator />
                <ListboxLabel>{priority}</ListboxLabel>
              </ListboxOption>
            ))}
          </Listbox>
        </Stack>
      </Inline>
      <Card>
        <CardHeader>
          <Heading level={2} size="md">
            Dispatch priority
          </Heading>
        </CardHeader>
        <CardBody>
          <Listbox aria-label="Priority, plain" variant="plain" defaultValue="Expedited">
            {PRIORITIES.map((priority) => (
              <ListboxOption key={priority} value={priority}>
                <ListboxIndicator />
                <ListboxLabel>{priority}</ListboxLabel>
              </ListboxOption>
            ))}
          </Listbox>
        </CardBody>
      </Card>
    </Stack>
  );
}
