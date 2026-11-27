import { useState } from 'react';

import { Card, CardBody, CardHeader } from '@slotted/react/card';
import { Fullscreen, FullscreenTrigger } from '@slotted/react/fullscreen';
import type { FullscreenError } from '@slotted/react/fullscreen';
import { Inline } from '@slotted/react/inline';
import { Heading, Text } from '@slotted/react/typography';

export default function FullscreenErrorExample() {
  const [failure, setFailure] = useState<FullscreenError | null>(null);

  function handleError(error: FullscreenError) {
    setFailure(error);
  }

  return (
    <Fullscreen onFullscreenError={handleError}>
      <Card>
        <CardHeader>
          <Inline align="center" justify="between">
            <Heading level={2} size="md">
              Warehouse floor plan
            </Heading>
            <FullscreenTrigger />
          </Inline>
        </CardHeader>
        <CardBody>
          <Text>Last error: {failure?.kind ?? 'none'}</Text>
        </CardBody>
      </Card>
    </Fullscreen>
  );
}
