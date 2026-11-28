import { Cascader } from '@slotted/react/cascader';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

interface Place {
  id: string;
  name: string;
  children?: readonly Place[];
}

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

export default function CascaderBehaviorExample() {
  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Opens a level on hover
        </Text>
        <Cascader aria-label="Warehouse, hover" expandOn="hover" {...hierarchy} />
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Stays open after a choice
        </Text>
        <Cascader aria-label="Warehouse, stays open" closeOnSelect={false} {...hierarchy} />
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Without a clear button
        </Text>
        <Cascader
          aria-label="Dock, not clearable"
          clearable={false}
          defaultValue="eu-rtm-a"
          {...hierarchy}
        />
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Layer inside the control
        </Text>
        <Cascader aria-label="Warehouse, no portal" portal={false} {...hierarchy} />
      </Stack>
    </Stack>
  );
}
