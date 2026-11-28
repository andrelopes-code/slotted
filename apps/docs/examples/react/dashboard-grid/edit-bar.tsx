import { Button } from '@slotted/react/button';
import { DashboardGrid, DashboardWidget } from '@slotted/react/dashboard-grid';
import type { DashboardGridHandle, DashboardLayout } from '@slotted/react/dashboard-grid';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useRef, useState } from 'react';

const LAYOUT: DashboardLayout = [
  { key: 'open-orders', x: 0, y: 0, w: 6, h: 2 },
  { key: 'late-pickups', x: 6, y: 0, w: 6, h: 2 },
];

export default function DashboardGridEditBarExample() {
  const [editing, setEditing] = useState(false);
  const grid = useRef<DashboardGridHandle>(null);

  return (
    <Stack gap={4}>
      <Inline gap={2}>
        <Button disabled={editing} onClick={() => setEditing(true)}>
          Edit layout
        </Button>
        <Button disabled={!editing} onClick={() => grid.current?.commitEditing()}>
          Save
        </Button>
        <Button disabled={!editing} onClick={() => grid.current?.cancelEditing()} variant="outline">
          Discard
        </Button>
      </Inline>
      <DashboardGrid
        aria-label="Warehouse overview"
        defaultLayout={LAYOUT}
        editBar={false}
        editing={editing}
        onEditingChange={setEditing}
        ref={grid}
      >
        <DashboardWidget title="Open orders" value="open-orders">
          <Text size="lg">1,284</Text>
        </DashboardWidget>
        <DashboardWidget title="Late pickups" value="late-pickups">
          <Text size="lg">17</Text>
        </DashboardWidget>
      </DashboardGrid>
    </Stack>
  );
}
