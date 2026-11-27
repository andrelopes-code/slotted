import { Meter } from '@slotted/react/meter';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const VOLUMES = [
  { name: 'Archive', used: 41 },
  { name: 'Orders database', used: 72 },
  { name: 'Application logs', used: 93 },
] as const;

export default function MeterRegions() {
  return (
    <Stack gap={4}>
      {VOLUMES.map(({ name, used }) => (
        <Stack gap={1} key={name}>
          <Text size="sm">
            {name}, {used}% used
          </Text>
          <Meter aria-label={`${name} disk usage`} high={85} low={60} optimum={0} value={used} />
        </Stack>
      ))}
      <Stack gap={1}>
        <Text size="sm">Scratch space, 93% used, tone info</Text>
        <Meter
          aria-label="Scratch space disk usage"
          high={85}
          low={60}
          optimum={0}
          tone="info"
          value={93}
        />
      </Stack>
    </Stack>
  );
}
