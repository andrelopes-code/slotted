import { Button, IconButton } from '@slotted/react/button';
import { ButtonGroup } from '@slotted/react/button-group';
import { Glyph } from '@slotted/react/icon';

export default function ButtonGroupSplit() {
  return (
    <ButtonGroup aria-label="Publish price list">
      <Button>Publish price list</Button>
      <IconButton aria-label="Preview price list">
        <Glyph name="eye" />
      </IconButton>
    </ButtonGroup>
  );
}
