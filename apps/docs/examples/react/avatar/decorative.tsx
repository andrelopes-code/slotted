import { Avatar } from '@slotted/react/avatar';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const PORTRAIT =
  'https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf';

export default function AvatarDecorative() {
  return (
    <Inline align="center" gap={3}>
      <Avatar decorative name="Maria Chen" size="lg" src={PORTRAIT} />
      <Stack gap={1}>
        <Text weight="medium">Maria Chen</Text>
        <Text size="sm" tone="muted">
          Warehouse supervisor
        </Text>
      </Stack>
    </Inline>
  );
}
