import { useState } from 'react';

import { Card, CardBody, CardHeader } from '@slotted/react/card';
import { Fullscreen, FullscreenTrigger } from '@slotted/react/fullscreen';
import type { FullscreenChangeRequest } from '@slotted/react/fullscreen';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

export default function FullscreenControlledExample() {
  const [presenting, setPresenting] = useState(false);
  const [reason, setReason] = useState('none yet');

  function handleChange(next: boolean, request: FullscreenChangeRequest) {
    setReason(request.reason);
    setPresenting(next);
  }

  return (
    <Fullscreen fullscreen={presenting} onFullscreenChange={handleChange}>
      <Card>
        <CardHeader>
          <Inline align="center" justify="between">
            <Heading level={2} size="md">
              Cold storage
            </Heading>
            <FullscreenTrigger />
          </Inline>
        </CardHeader>
        <CardBody>
          <Stack gap={2}>
            <Text>Full screen: {presenting ? 'on' : 'off'}</Text>
            <Text>Last request: {reason}</Text>
          </Stack>
        </CardBody>
      </Card>
    </Fullscreen>
  );
}
