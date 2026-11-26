import { Button, IconButton, ToggleButton } from '@slotted/react/button';
import { ButtonGroup } from '@slotted/react/button-group';
import { Glyph } from '@slotted/react/icon';

export default function ButtonGroupToggle() {
  return (
    <ButtonGroup aria-label="Balances" tone="secondary" variant="outline">
      <Button>Refresh</Button>
      <ToggleButton defaultPressed>Auto-refresh</ToggleButton>
      <IconButton aria-label="Download balances">
        <Glyph name="download" />
      </IconButton>
    </ButtonGroup>
  );
}
