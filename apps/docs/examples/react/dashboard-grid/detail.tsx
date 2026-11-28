import { DashboardGrid, DashboardWidget } from '@slotted/react/dashboard-grid';
import type { DashboardLayout } from '@slotted/react/dashboard-grid';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useState } from 'react';

const LAYOUT: DashboardLayout = [
  { key: 'revenue', x: 0, y: 0, w: 4, h: 2 },
  { key: 'open-orders', x: 4, y: 0, w: 4, h: 2 },
  { key: 'carriers', x: 8, y: 0, w: 4, h: 2 },
];

export default function DashboardGridDetailExample() {
  const [opened, setOpened] = useState('Nothing opened yet.');

  return (
    <Stack gap={4}>
      <DashboardGrid aria-label="Warehouse overview" defaultLayout={LAYOUT}>
        <DashboardWidget detailHref="#revenue" title="Revenue" value="revenue">
          <Text size="lg">€48,200</Text>
        </DashboardWidget>
        <DashboardWidget
          onDetail={() => setOpened('Open orders opened in a panel.')}
          title="Open orders"
          value="open-orders"
        >
          <Text size="lg">1,284</Text>
        </DashboardWidget>
        <DashboardWidget
          detailHref="#carriers"
          renderDetail={(props) => <a {...props} />}
          title="Carriers"
          value="carriers"
        >
          <Text size="lg">3 active</Text>
        </DashboardWidget>
      </DashboardGrid>
      <Text size="sm" tone="muted">
        {opened}
      </Text>
    </Stack>
  );
}
