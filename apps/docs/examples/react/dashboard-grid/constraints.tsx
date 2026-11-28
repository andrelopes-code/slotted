import { DashboardGrid, DashboardWidget } from '@slotted/react/dashboard-grid';
import type { DashboardLayout } from '@slotted/react/dashboard-grid';
import { Text } from '@slotted/react/typography';

const LAYOUT: DashboardLayout = [
  { key: 'revenue', x: 0, y: 0, w: 3, h: 2 },
  { key: 'open-orders', x: 0, y: 2, w: 3, h: 2 },
  { key: 'carriers', x: 3, y: 0, w: 6, h: 3 },
  { key: 'dock-schedule', x: 9, y: 0, w: 3, h: 2 },
];

export default function DashboardGridConstraintsExample() {
  return (
    <DashboardGrid aria-label="Warehouse overview" defaultEditing defaultLayout={LAYOUT}>
      <DashboardWidget movable={false} title="Daily revenue" value="revenue">
        <Text size="lg">€48,200</Text>
      </DashboardWidget>
      <DashboardWidget removable={false} title="Open orders" value="open-orders">
        <Text size="lg">1,284</Text>
      </DashboardWidget>
      <DashboardWidget minColumns={4} minRows={3} title="Orders by carrier" value="carriers">
        <Text>Northwind Freight 612, Harbor Express 441, Alpine Post 231.</Text>
      </DashboardWidget>
      <DashboardWidget resizable={false} title="Dock schedule" value="dock-schedule">
        <Text>14 arrivals today.</Text>
      </DashboardWidget>
    </DashboardGrid>
  );
}
