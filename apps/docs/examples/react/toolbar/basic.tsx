import { Button } from '@slotted/react/button';
import { Toolbar } from '@slotted/react/toolbar';

export default function ToolbarBasic() {
  return (
    <Toolbar aria-label="Purchase order actions">
      <Button variant="ghost">Approve</Button>
      <Button variant="ghost">Print</Button>
      <Button variant="ghost">Export</Button>
      <Button variant="ghost">Archive</Button>
    </Toolbar>
  );
}
