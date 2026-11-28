import { Button } from '@slotted/react/button';
import { Cascader } from '@slotted/react/cascader';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useState, type FormEvent } from 'react';

interface Place {
  id: string;
  name: string;
  children?: readonly Place[];
}

const initial = ['eu-rtm-a', 'na-chi-b'];

const places: readonly Place[] = [
  {
    id: 'eu',
    name: 'Europe',
    children: [
      {
        id: 'eu-rtm',
        name: 'Rotterdam',
        children: [
          { id: 'eu-rtm-a', name: 'Dock A' },
          { id: 'eu-rtm-b', name: 'Dock B' },
          { id: 'eu-rtm-cold', name: 'Cold store' },
        ],
      },
      {
        id: 'eu-ham',
        name: 'Hamburg',
        children: [
          { id: 'eu-ham-1', name: 'Dock 1' },
          { id: 'eu-ham-2', name: 'Dock 2' },
        ],
      },
    ],
  },
  {
    id: 'na',
    name: 'North America',
    children: [
      {
        id: 'na-chi',
        name: 'Chicago',
        children: [
          { id: 'na-chi-a', name: 'Dock A' },
          { id: 'na-chi-b', name: 'Dock B' },
        ],
      },
      { id: 'na-dal', name: 'Dallas', children: [{ id: 'na-dal-a', name: 'Dock A' }] },
    ],
  },
  {
    id: 'ap',
    name: 'Asia Pacific',
    children: [
      {
        id: 'ap-sin',
        name: 'Singapore',
        children: [
          { id: 'ap-sin-1', name: 'Dock 1' },
          { id: 'ap-sin-2', name: 'Dock 2' },
          { id: 'ap-sin-bond', name: 'Bonded store' },
        ],
      },
    ],
  },
];

const getChildren = (place: Place) => place.children;
const getKey = (place: Place) => place.id;
const getLabel = (place: Place) => place.name;
const hierarchy = { getChildren, getKey, getLabel, nodes: places };

export default function CascaderFormExample() {
  const [submitted, setSubmitted] = useState<readonly string[]>([]);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(new FormData(event.currentTarget).getAll('dock').map(String));
  }

  return (
    <form onSubmit={handleSubmit}>
      <Stack gap={4}>
        <Cascader
          aria-label="Docks"
          defaultValue={initial}
          name="dock"
          selectionMode="multiple"
          {...hierarchy}
        />
        <Inline>
          <Button type="submit">Save docks</Button>
        </Inline>
        {submitted.length > 0 && (
          <Text size="sm" tone="muted">
            Submitted: {submitted.join(', ')}
          </Text>
        )}
      </Stack>
    </form>
  );
}
