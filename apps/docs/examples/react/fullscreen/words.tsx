import { Card, CardBody, CardHeader } from '@slotted/react/card';
import { Fullscreen, FullscreenTrigger } from '@slotted/react/fullscreen';
import { Glyph, Icon } from '@slotted/react/icon';
import { Inline } from '@slotted/react/inline';
import { Heading, Text } from '@slotted/react/typography';

const MESSAGES = {
  enter: 'Present',
  entered: 'Presenting. Press Escape to exit.',
  exit: 'End presentation',
  exited: 'Presentation ended.',
};

export default function FullscreenWordsExample() {
  return (
    <Fullscreen messages={MESSAGES}>
      <Card>
        <CardHeader>
          <Inline align="center" justify="between">
            <Heading level={2} size="md">
              Quarterly inventory review
            </Heading>
            <FullscreenTrigger
              icon={(on) => (
                <Icon>
                  <Glyph name={on ? 'x' : 'presentation'} />
                </Icon>
              )}
              variant="outline"
            />
          </Inline>
        </CardHeader>
        <CardBody>
          <Text>Stock value fell 3.2% against the second quarter.</Text>
        </CardBody>
      </Card>
    </Fullscreen>
  );
}
