import { Button } from '@slotted/react/button';
import {
  DashboardGrid,
  DashboardWidget,
  usePersistedDashboardLayout,
} from '@slotted/react/dashboard-grid';
import type { DashboardLayout } from '@slotted/react/dashboard-grid';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useState } from 'react';

const DEFAULT_LAYOUT: DashboardLayout = [
  { key: 'open-orders', x: 0, y: 0, w: 4, h: 2 },
  { key: 'late-pickups', x: 4, y: 0, w: 4, h: 2 },
  { key: 'low-stock', x: 8, y: 0, w: 4, h: 2 },
];

export default function DashboardGridPersistenceExample() {
  const persisted = usePersistedDashboardLayout({
    key: 'northwind-warehouse-overview',
    defaultLayout: DEFAULT_LAYOUT,
  });
  const [editing, setEditing] = useState(false);

  return (
    <Stack gap={4}>
      <Inline gap={2}>
        <Button onClick={() => setEditing(true)}>Edit layout</Button>
        <Button onClick={persisted.clear} variant="outline">
          Forget layout
        </Button>
      </Inline>
      <DashboardGrid
        aria-label="Warehouse overview"
        defaultLayout={persisted.defaultLayout}
        editing={editing}
        layout={persisted.layout}
        onEditingChange={setEditing}
        onLayoutChange={persisted.onLayoutChange}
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
      </DashboardGrid>
    </Stack>
  );
}
