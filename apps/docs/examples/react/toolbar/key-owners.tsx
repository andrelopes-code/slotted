import { Button } from '@slotted/react/button';
import { TextField } from '@slotted/react/text-field';
import { Toolbar, ToolbarSpacer } from '@slotted/react/toolbar';

export default function ToolbarKeyOwners() {
  return (
    <Toolbar aria-label="Order filters" variant="outline">
      <Button variant="outline">All</Button>
      <Button variant="outline">Open</Button>
      <ToolbarSpacer />
      <TextField aria-label="Search orders" placeholder="Search orders" type="search" />
    </Toolbar>
  );
}
