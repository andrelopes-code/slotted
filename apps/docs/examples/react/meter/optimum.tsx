import { Meter } from '@slotted/react/meter';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const SUPPLIES = [
  { name: 'Pallet wrap', level: 80 },
  { name: 'Shipping labels', level: 45 },
  { name: 'Packing tape', level: 15 },
] as const;

export default function MeterOptimum() {
  return (
    <Stack gap={4}>
      {SUPPLIES.map(({ level, name }) => (
        <Stack gap={1} key={name}>
          <Text size="sm">
            {name}, {level}% of the bin
          </Text>
          <Meter
            aria-label={`${name} stock level`}
            high={60}
            low={25}
            optimum={100}
            value={level}
          />
        </Stack>
      ))}
    </Stack>
  );
}
