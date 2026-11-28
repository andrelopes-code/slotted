import { Button } from '@slotted/react/button';
import { DashboardGrid, DashboardWidget } from '@slotted/react/dashboard-grid';
import type { DashboardLayout } from '@slotted/react/dashboard-grid';
import { Text } from '@slotted/react/typography';

const LAYOUT: DashboardLayout = [
  { key: 'revenue', x: 0, y: 0, w: 8, h: 3 },
  { key: 'open-orders', x: 8, y: 0, w: 4, h: 3 },
];

export default function DashboardGridContentExample() {
  return (
    <DashboardGrid aria-label="Warehouse overview" defaultLayout={LAYOUT}>
      <DashboardWidget
        actions={<Button size="sm">Export</Button>}
        description="Last twelve weeks, all channels"
        footer={
          <Text size="sm" tone="muted">
            Updated 4 minutes ago
          </Text>
        }
        help="Net of returns and discounts, in euros."
        title="Revenue by week"
        value="revenue"
      >
        <Text size="lg">€48,200</Text>
      </DashboardWidget>
      <DashboardWidget description="Waiting to ship" title="Open orders" value="open-orders">
        <Text size="lg">1,284</Text>
      </DashboardWidget>
    </DashboardGrid>
  );
}
