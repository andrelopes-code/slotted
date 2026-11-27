import { Card, CardBody } from '@slotted/react/card';
import {
  Fullscreen,
  FullscreenDefaultsProvider,
  FullscreenTrigger,
} from '@slotted/react/fullscreen';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function FullscreenDefaultsExample() {
  return (
    <FullscreenDefaultsProvider mode="layout" size="sm" variant="outline">
      <Stack gap={3}>
        <Fullscreen>
          <Card>
            <CardBody>
              <Inline align="center" justify="between">
                <Text>Inbound dock</Text>
                <FullscreenTrigger />
              </Inline>
            </CardBody>
          </Card>
        </Fullscreen>

        <Fullscreen>
          <Card>
            <CardBody>
              <Inline align="center" justify="between">
                <Text>Outbound dock</Text>
                <FullscreenTrigger />
              </Inline>
            </CardBody>
          </Card>
        </Fullscreen>

        <Fullscreen>
          <Card>
            <CardBody>
              <Inline align="center" justify="between">
                <Text>Returns dock</Text>
                <FullscreenTrigger size="lg" variant="ghost" />
              </Inline>
            </CardBody>
          </Card>
        </Fullscreen>
      </Stack>
    </FullscreenDefaultsProvider>
  );
}
