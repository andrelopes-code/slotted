import { Button, IconButton } from '@slotted/react/button';
import { Checkbox } from '@slotted/react/checkbox';
import { Glyph } from '@slotted/react/icon';
import { Link } from '@slotted/react/link';
import { Stack } from '@slotted/react/stack';
import { Toolbar, ToolbarSeparator } from '@slotted/react/toolbar';
import { Text } from '@slotted/react/typography';

export default function ToolbarKeyboard() {
  return (
    <Stack gap={4}>
      <Toolbar aria-label="Shipment list" variant="outline">
        <Button start={<Glyph name="rotate-ccw" />}>Refresh</Button>
        <Checkbox>Include drafts</Checkbox>
        <ToolbarSeparator />
        <Link href="#shipping-rules">Shipping rules</Link>
      </Toolbar>
      <Toolbar aria-label="Shipment pages" loop={false} variant="outline">
        <IconButton aria-label="Previous page">
          <Glyph name="chevron-left" />
        </IconButton>
        <Text size="sm" tone="muted">
          Page 3 of 12
        </Text>
        <IconButton aria-label="Next page">
          <Glyph name="chevron-right" />
        </IconButton>
      </Toolbar>
    </Stack>
  );
}
