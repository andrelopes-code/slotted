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

export default function CascaderAppearanceExample() {
  return (
    <Stack gap={4}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Size
        </Text>
        <Cascader aria-label="Dock, small" defaultValue="eu-rtm-a" size="sm" {...hierarchy} />
        <Cascader aria-label="Dock, medium" defaultValue="eu-rtm-a" size="md" {...hierarchy} />
        <Cascader aria-label="Dock, large" defaultValue="eu-rtm-a" size="lg" {...hierarchy} />
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Variant
        </Text>
        <Cascader
          aria-label="Dock, outline"
          defaultValue="eu-rtm-a"
          variant="outline"
          {...hierarchy}
        />
        <Cascader
          aria-label="Dock, subtle"
          defaultValue="eu-rtm-a"
          variant="subtle"
          {...hierarchy}
        />
        <Cascader aria-label="Dock, plain" defaultValue="eu-rtm-a" variant="plain" {...hierarchy} />
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          Width
        </Text>
        <Cascader
          aria-label="Dock, fit to content"
          defaultValue="eu-rtm-a"
          fullWidth={false}
          {...hierarchy}
        />
      </Stack>
    </Stack>
  );
}
