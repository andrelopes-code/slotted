import { Card } from '@slotted/react/card';
import { ScrollArea } from '@slotted/react/scroll-area';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const GUTTERS = ['auto', 'stable', 'both-edges'] as const;

export default function ScrollAreaGutterExample() {
  return (
    <Stack gap={3}>
      {GUTTERS.map((gutter) => (
        <Stack gap={1} key={gutter}>
          <Text size="sm" weight="semibold">
            {gutter}
          </Text>
          <Card>
            <ScrollArea gutter={gutter} maxBlockSize="6rem">
              <ScrollArea.Content>
                <Stack gap={1}>
                  <Text align="center" size="sm">
                    Order 48213
                  </Text>
                  <Text align="center" size="sm" tone="muted">
                    Ships Friday
                  </Text>
                </Stack>
              </ScrollArea.Content>
            </ScrollArea>
          </Card>
        </Stack>
      ))}
    </Stack>
  );
}
