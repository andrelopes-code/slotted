import { Button } from '@slotted/react/button';
import { DashboardGrid, DashboardWidget } from '@slotted/react/dashboard-grid';
import type { DashboardLayout, DashboardLayoutRequest } from '@slotted/react/dashboard-grid';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useState } from 'react';

const INITIAL: DashboardLayout = [
  { key: 'open-orders', x: 0, y: 0, w: 4, h: 2 },
  { key: 'late-pickups', x: 4, y: 0, w: 4, h: 2 },
  { key: 'low-stock', x: 8, y: 0, w: 4, h: 2 },
  { key: 'returns', x: 0, y: 2, w: 4, h: 2, hidden: true },
];

export default function DashboardGridEditingExample() {
  const [layout, setLayout] = useState<DashboardLayout>(INITIAL);
  const [editing, setEditing] = useState(false);
  const [last, setLast] = useState('No request yet.');

  function handleLayoutChange(next: DashboardLayout, request: DashboardLayoutRequest) {
    setLayout(next);
    setLast(`Last request: ${request.change.kind} (${request.reason}).`);
  }

  return (
    <Stack gap={4}>
      <Inline align="center" justify="between">
        <Text size="sm" tone="muted">
          {last}
        </Text>
        <Button onClick={() => setEditing(true)}>Edit layout</Button>
      </Inline>
      <DashboardGrid
        aria-label="Warehouse overview"
        editing={editing}
        layout={layout}
        onEditingChange={setEditing}
        onLayoutChange={handleLayoutChange}
      >
        <DashboardWidget title="Open orders" value="open-orders">
          <Text size="lg">1,284</Text>
        </DashboardWidget>
        <DashboardWidget title="Late pickups" value="late-pickups">
          <Text size="lg">17</Text>
        </DashboardWidget>
        <DashboardWidget title="Low stock" value="low-stock">
          <Text size="lg">42 products</Text>
        </DashboardWidget>
        <DashboardWidget title="Returns" value="returns">
          <Text size="lg">9 today</Text>
        </DashboardWidget>
      </DashboardGrid>
    </Stack>
  );
}
