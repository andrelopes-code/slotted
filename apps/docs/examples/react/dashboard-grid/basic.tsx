import { DashboardGrid, DashboardWidget } from '@slotted/react/dashboard-grid';
import type { DashboardLayout } from '@slotted/react/dashboard-grid';
import { Text } from '@slotted/react/typography';

const LAYOUT: DashboardLayout = [
  { key: 'open-orders', x: 0, y: 0, w: 4, h: 2 },
  { key: 'late-pickups', x: 4, y: 0, w: 4, h: 2 },
  { key: 'low-stock', x: 8, y: 0, w: 4, h: 2 },
  { key: 'throughput', x: 0, y: 2, w: 12, h: 2 },
];

export default function DashboardGridBasicExample() {
  return (
    <DashboardGrid aria-label="Warehouse overview" columns={12} defaultLayout={LAYOUT}>
      <DashboardWidget title="Open orders" value="open-orders">
        <Text size="lg">1,284</Text>
      </DashboardWidget>
      <DashboardWidget title="Late pickups" value="late-pickups">
        <Text size="lg">17</Text>
      </DashboardWidget>
      <DashboardWidget title="Low stock" value="low-stock">
        <Text size="lg">42 products</Text>
      </DashboardWidget>
      <DashboardWidget title="Throughput" value="throughput">
        <Text>318 parcels packed per hour, 6 packers on shift.</Text>
      </DashboardWidget>
    </DashboardGrid>
  );
}
