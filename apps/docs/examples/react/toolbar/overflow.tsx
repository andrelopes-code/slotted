import { Button } from '@slotted/react/button';
import { Stack } from '@slotted/react/stack';
import { Toolbar } from '@slotted/react/toolbar';

export default function ToolbarOverflowModes() {
  return (
    <Stack gap={4}>
      <Toolbar aria-label="Order actions, wrapping" overflow="wrap" variant="outline">
        <Button variant="ghost">Duplicate</Button>
        <Button variant="ghost">Reassign</Button>
        <Button variant="ghost">Rename</Button>
        <Button variant="ghost">Share</Button>
        <Button variant="ghost">Archive</Button>
      </Toolbar>
      <Toolbar aria-label="Order actions, scrolling" overflow="scroll" variant="outline">
        <Button variant="ghost">Duplicate</Button>
        <Button variant="ghost">Reassign</Button>
        <Button variant="ghost">Rename</Button>
        <Button variant="ghost">Share</Button>
        <Button variant="ghost">Archive</Button>
      </Toolbar>
    </Stack>
  );
}
