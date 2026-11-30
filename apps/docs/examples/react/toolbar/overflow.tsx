import { Button } from '@slotted/react/button';
import { Glyph } from '@slotted/react/icon';
import { Stack } from '@slotted/react/stack';
import { Toolbar } from '@slotted/react/toolbar';

export default function ToolbarOverflowModes() {
  return (
    <Stack gap={4}>
      <Toolbar aria-label="Order actions, wrapping" overflow="wrap" variant="outline">
        <Button start={<Glyph name="copy" />}>Duplicate</Button>
        <Button start={<Glyph name="person" />}>Reassign</Button>
        <Button start={<Glyph name="pencil" />}>Rename</Button>
        <Button start={<Glyph name="pin" />}>Pin</Button>
        <Button start={<Glyph name="file-archive" />}>Archive</Button>
      </Toolbar>
      <Toolbar aria-label="Order actions, scrolling" overflow="scroll" variant="outline">
        <Button start={<Glyph name="copy" />}>Duplicate</Button>
        <Button start={<Glyph name="person" />}>Reassign</Button>
        <Button start={<Glyph name="pencil" />}>Rename</Button>
        <Button start={<Glyph name="pin" />}>Pin</Button>
        <Button start={<Glyph name="file-archive" />}>Archive</Button>
      </Toolbar>
    </Stack>
  );
}
