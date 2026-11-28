import { DashboardGrid, DashboardWidget } from '@slotted/react/dashboard-grid';
import type { DashboardLayout } from '@slotted/react/dashboard-grid';
import { Text } from '@slotted/react/typography';

const LAYOUT: DashboardLayout = [
  { key: 'open-orders', x: 0, y: 0, w: 4, h: 2 },
  { key: 'late-pickups', x: 4, y: 0, w: 4, h: 2 },
  { key: 'returns', x: 8, y: 0, w: 4, h: 2, hidden: true },
];

const MESSAGES = {
  add: 'Add a widget',
  cancel: 'Discard changes',
  done: 'Save layout',
  editBar: 'Layout tools',
  reset: 'Restore defaults',
};

export default function DashboardGridLabelsExample() {
  return (
    <DashboardGrid
      aria-label="Warehouse overview"
      defaultEditing
      defaultLayout={LAYOUT}
      messages={MESSAGES}
    >
      <DashboardWidget title="Open orders" value="open-orders">
        <Text size="lg">1,284</Text>
      </DashboardWidget>
      <DashboardWidget title="Late pickups" value="late-pickups">
        <Text size="lg">17</Text>
      </DashboardWidget>
      <DashboardWidget title="Returns" value="returns">
        <Text size="lg">9 today</Text>
      </DashboardWidget>
    </DashboardGrid>
  );
}
