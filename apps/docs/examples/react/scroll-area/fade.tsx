import { ScrollArea } from '@slotted/react/scroll-area';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const CARRIERS = [
  'Northwind Freight · pickup 08:30',
  'Harbor Parcel · pickup 10:00',
  'Alpine Express · pickup 11:15',
  'Meridian Cargo · pickup 13:00',
  'Baltic Lines · pickup 14:45',
  'Coastal Courier · pickup 16:20',
  'Summit Logistics · pickup 17:30',
  'Delta Transit · pickup 18:00',
];

const FADES = ['both', 'end', 'none'] as const;

export default function ScrollAreaFadeExample() {
  return (
    <Stack gap={3}>
      {FADES.map((fade) => (
        <Stack gap={1} key={fade}>
          <Text size="sm" weight="semibold">
            {fade}
          </Text>
          <ScrollArea
            fade={fade}
            maxBlockSize="5rem"
            messages={{ label: `Carrier pickups, fade ${fade}` }}
          >
            <ScrollArea.Content>
              <Stack gap={1}>
                {CARRIERS.map((carrier) => (
                  <Text key={carrier} size="sm">
                    {carrier}
                  </Text>
                ))}
              </Stack>
            </ScrollArea.Content>
          </ScrollArea>
        </Stack>
      ))}
    </Stack>
  );
}
