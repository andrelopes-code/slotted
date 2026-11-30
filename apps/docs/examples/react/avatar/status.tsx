import { Avatar } from '@slotted/react/avatar';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const PORTRAIT =
  'https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf';

const STATUSES = ['idle', 'loading', 'loaded', 'error'] as const;

export default function AvatarStatusExample() {
  return (
    <Inline gap={6}>
      {STATUSES.map((status) => (
        <Stack gap={2} key={status}>
          <Avatar name="Maria Chen" size="lg" src={PORTRAIT} status={status} />
          <Text size="sm" tone="muted">
            {status}
          </Text>
        </Stack>
      ))}
    </Inline>
  );
}
