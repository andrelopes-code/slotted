import { Button } from '@slotted/react/button';
import { Checkbox } from '@slotted/react/checkbox';
import { Link } from '@slotted/react/link';
import { Stack } from '@slotted/react/stack';
import { Toolbar, ToolbarSeparator } from '@slotted/react/toolbar';

export default function ToolbarKeyboard() {
  return (
    <Stack gap={4}>
      <Toolbar aria-label="Shipment list" variant="outline">
        <Button variant="ghost">Refresh</Button>
        <Checkbox>Include drafts</Checkbox>
        <ToolbarSeparator />
        <Link href="#shipping-rules">Shipping rules</Link>
      </Toolbar>
      <Toolbar aria-label="Pages, no wrap" loop={false} variant="outline">
        <Button variant="ghost">Previous page</Button>
        <Button variant="ghost">Next page</Button>
      </Toolbar>
    </Stack>
  );
}
