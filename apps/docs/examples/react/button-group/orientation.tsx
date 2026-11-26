import { Button, IconButton } from '@slotted/react/button';
import { ButtonGroup } from '@slotted/react/button-group';
import { Glyph } from '@slotted/react/icon';
import { Inline } from '@slotted/react/inline';

export default function ButtonGroupOrientation() {
  return (
    <Inline gap={6}>
      <ButtonGroup
        aria-label="Shipment actions"
        orientation="vertical"
        tone="secondary"
        variant="outline"
      >
        <Button>Track</Button>
        <Button>Reroute</Button>
        <Button>Cancel</Button>
      </ButtonGroup>
      <ButtonGroup aria-label="Row actions" orientation="vertical" tone="secondary" variant="ghost">
        <IconButton aria-label="Copy tracking number">
          <Glyph name="copy" />
        </IconButton>
        <IconButton aria-label="Download label">
          <Glyph name="download" />
        </IconButton>
        <IconButton aria-label="Delete shipment">
          <Glyph name="trash" />
        </IconButton>
      </ButtonGroup>
    </Inline>
  );
}
