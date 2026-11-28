import {
  DashboardGrid,
  DashboardGridDefaultsProvider,
  DashboardWidget,
} from '@slotted/react/dashboard-grid';
import type { DashboardLayout } from '@slotted/react/dashboard-grid';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const INHERITED: DashboardLayout = [
  { key: 'open-orders', x: 0, y: 0, w: 4, h: 2 },
  { key: 'late-pickups', x: 4, y: 0, w: 4, h: 2 },
];

const OWN: DashboardLayout = [
  { key: 'low-stock', x: 0, y: 0, w: 2, h: 2 },
  { key: 'returns', x: 2, y: 0, w: 2, h: 2 },
];

export default function DashboardGridDefaultsExample() {
  return (
    <DashboardGridDefaultsProvider columns={8} headingLevel={4}>
      <Stack gap={4}>
        <Text size="sm" tone="muted">
          Inherits eight columns and level 4 headings.
        </Text>
        <DashboardGrid aria-label="Orders" defaultLayout={INHERITED}>
          <DashboardWidget title="Open orders" value="open-orders">
            <Text size="lg">1,284</Text>
          </DashboardWidget>
          <DashboardWidget title="Late pickups" value="late-pickups">
            <Text size="lg">17</Text>
          </DashboardWidget>
        </DashboardGrid>
        <Text size="sm" tone="muted">
          States four columns and level 3 headings.
        </Text>
        <DashboardGrid aria-label="Stock" columns={4} defaultLayout={OWN} headingLevel={3}>
          <DashboardWidget title="Low stock" value="low-stock">
            <Text size="lg">42</Text>
          </DashboardWidget>
          <DashboardWidget title="Returns" value="returns">
            <Text size="lg">9</Text>
          </DashboardWidget>
        </DashboardGrid>
      </Stack>
    </DashboardGridDefaultsProvider>
  );
}
