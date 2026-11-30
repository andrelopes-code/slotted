import { useState } from 'react';
import { Avatar } from '@slotted/react/avatar';
import type { AvatarStatus } from '@slotted/react/avatar';
import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const PORTRAIT =
  'https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf';
const UNREADABLE = 'data:image/png;base64,AAAA';

export default function AvatarPicture() {
  const [failed, setFailed] = useState(false);
  const [status, setStatus] = useState<AvatarStatus>('loading');

  return (
    <Stack gap={4}>
      <Avatar
        name="Maria Chen"
        onStatusChange={setStatus}
        size="xl"
        src={failed ? UNREADABLE : PORTRAIT}
      />
      <Text size="sm" tone="muted">
        Status: {status}
      </Text>
      <Inline>
        <Button onClick={() => setFailed(!failed)} tone="secondary" variant="outline">
          {failed ? 'Restore the picture' : 'Fail the request'}
        </Button>
      </Inline>
    </Stack>
  );
}
