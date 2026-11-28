import { Cascader } from '@slotted/react/cascader';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

interface Place {
  id: string;
  name: string;
  children?: readonly Place[];
}

const isColdStore = (place: Place) => place.id === 'eu-rtm-cold';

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

export default function CascaderStatesExample() {
  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Disabled
        </Text>
        <Cascader aria-label="Dock, disabled" defaultValue="eu-rtm-a" disabled {...hierarchy} />
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Read only
        </Text>
        <Cascader aria-label="Dock, read only" defaultValue="eu-rtm-a" readOnly {...hierarchy} />
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Required
        </Text>
        <Cascader aria-label="Dock, required" required {...hierarchy} />
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Invalid
        </Text>
        <Cascader aria-label="Dock, invalid" invalid {...hierarchy} />
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Disabled node
        </Text>
        <Cascader
          aria-label="Dock, cold store unavailable"
          isNodeDisabled={isColdStore}
          {...hierarchy}
        />
      </Stack>
    </Stack>
  );
}
