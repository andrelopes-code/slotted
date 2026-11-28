import { DashboardGrid, DashboardWidget } from '@slotted/react/dashboard-grid';
import type { DashboardLayout } from '@slotted/react/dashboard-grid';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const LAYOUT: DashboardLayout = [
  { key: 'dock-notes', x: 0, y: 0, w: 6, h: 2 },
  { key: 'shift-summary', x: 6, y: 0, w: 6, h: 2 },
];

export default function DashboardGridAutoRowsExample() {
  return (
    <DashboardGrid aria-label="Warehouse overview" defaultLayout={LAYOUT}>
      <DashboardWidget maxRows={4} rows="auto" title="Dock notes" value="dock-notes">
        <Stack gap={2}>
          <Text>Door 3 closed for a leveler repair until 14:00.</Text>
          <Text>Harbor Express arrives 40 minutes early.</Text>
          <Text>Alpine Post needs two pallets re-labeled.</Text>
          <Text>Door 7 holds a cold-chain delivery.</Text>
          <Text>Forklift 2 is out for service.</Text>
          <Text>Night shift hands over at 22:00.</Text>
        </Stack>
      </DashboardWidget>
      <DashboardWidget rows="auto" title="Shift summary" value="shift-summary">
        <Text>6 packers on shift.</Text>
      </DashboardWidget>
    </DashboardGrid>
  );
}
