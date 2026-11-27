import { Glyph, Icon } from '@slotted/react/icon';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function IconTypeExample() {
  return (
    <Stack gap={3}>
      <Text size="xs">
        <Icon size="text">
          <Glyph name="clock" />
        </Icon>{' '}
        Pickup window closes at 17:30
      </Text>
      <Text size="md">
        <Icon size="text">
          <Glyph name="calendar" />
        </Icon>{' '}
        Next cycle count on 14 March
      </Text>
      <Text size="xl">
        <Icon size="text">
          <Glyph name="trending-up" />
        </Icon>{' '}
        Revenue up 8.4% this week
      </Text>
    </Stack>
  );
}
