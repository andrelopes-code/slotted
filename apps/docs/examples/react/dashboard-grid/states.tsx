import { Button } from '@slotted/react/button';
import { DashboardGrid, DashboardWidget } from '@slotted/react/dashboard-grid';
import type { DashboardLayout } from '@slotted/react/dashboard-grid';
import { SkeletonText } from '@slotted/react/skeleton';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';
import { useState } from 'react';

const LAYOUT: DashboardLayout = [
  { key: 'open-orders', x: 0, y: 0, w: 4, h: 3 },
  { key: 'top-products', x: 4, y: 0, w: 4, h: 3 },
  { key: 'shipments', x: 8, y: 0, w: 4, h: 3 },
  { key: 'returns', x: 0, y: 3, w: 6, h: 3 },
  { key: 'dock-schedule', x: 6, y: 3, w: 6, h: 3 },
];

export default function DashboardGridStatesExample() {
  const [retries, setRetries] = useState(0);

  return (
    <Stack gap={4}>
      <DashboardGrid aria-label="Warehouse overview" defaultLayout={LAYOUT}>
        <DashboardWidget loading title="Open orders" value="open-orders" />
        <DashboardWidget
          loading
          skeleton={<SkeletonText lines={4} />}
          title="Top products"
          value="top-products"
        />
        <DashboardWidget busy title="Shipments" value="shipments">
          <Text size="lg">386 today</Text>
        </DashboardWidget>
        <DashboardWidget
          emptyAction={<Button>Record a return</Button>}
          emptyDescription="Returns appear here when a customer opens one."
          emptyTitle="No returns today"
          status="empty"
          title="Returns"
          value="returns"
        />
        <DashboardWidget
          errorDescription="The carrier service did not answer."
          errorTitle="Dock schedule unavailable"
          onRetry={() => setRetries((count) => count + 1)}
          status="error"
          title="Dock schedule"
          value="dock-schedule"
        />
      </DashboardGrid>
      <Text size="sm" tone="muted">
        Try again pressed {retries} times.
      </Text>
    </Stack>
  );
}
