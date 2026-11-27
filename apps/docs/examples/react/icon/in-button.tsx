import { Button } from '@slotted/react/button';
import { Glyph, Icon } from '@slotted/react/icon';
import { Inline } from '@slotted/react/inline';

export default function IconInButtonExample() {
  return (
    <Inline gap={2}>
      <Button
        start={
          <Icon>
            <Glyph name="download" />
          </Icon>
        }
      >
        Export report
      </Button>
      <Button
        end={
          <Icon directional>
            <Glyph name="arrow-right" />
          </Icon>
        }
        tone="secondary"
        variant="outline"
      >
        Continue to payment
      </Button>
    </Inline>
  );
}
