import { Button, IconButton } from '@slotted/react/button';
import { ButtonGroup } from '@slotted/react/button-group';
import { Glyph } from '@slotted/react/icon';

export default function ButtonGroupBasic() {
  return (
    <ButtonGroup aria-label="Order actions" tone="secondary" variant="outline">
      <Button>Approve</Button>
      <Button>Hold</Button>
      <Button>Ship</Button>
      <IconButton aria-label="More order actions">
        <Glyph name="ellipsis" />
      </IconButton>
    </ButtonGroup>
  );
}
