import { useState } from 'react';
import type { SubmitEvent } from 'react';
import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Listbox, ListboxIndicator, ListboxLabel, ListboxOption } from '@slotted/react/listbox';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const REGIONS = ['Northeast', 'Midwest', 'South', 'Mountain West', 'Pacific'];

export default function ListboxForms() {
  const [submitted, setSubmitted] = useState<string | null>(null);

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const regions = new FormData(event.currentTarget).getAll('regions');
    setSubmitted(regions.length > 0 ? regions.join(', ') : 'nothing');
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap={4}>
        <Listbox
          aria-label="Sales regions"
          name="regions"
          selectionMode="multiple"
          required
          defaultValue={['Midwest']}
        >
          {REGIONS.map((region) => (
            <ListboxOption key={region} value={region}>
              <ListboxIndicator />
              <ListboxLabel>{region}</ListboxLabel>
            </ListboxOption>
          ))}
        </Listbox>
        <Inline gap={3} align="center">
          <Button type="submit">Save</Button>
          {submitted && (
            <Text size="sm" tone="muted">
              Submitted {submitted}
            </Text>
          )}
        </Inline>
      </Stack>
    </form>
  );
}
