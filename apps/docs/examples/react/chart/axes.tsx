import { Chart } from '@slotted/react/chart';
import { Stack } from '@slotted/react/stack';

const daily = [
  { day: '2026-03-02', sessions: 1840 },
  { day: '2026-03-03', sessions: 1920 },
  { day: '2026-03-04', sessions: 2105 },
  { day: '2026-03-05', sessions: 1980 },
  { day: '2026-03-06', sessions: 2210 },
  { day: '2026-03-09', sessions: 2480 },
  { day: '2026-03-10', sessions: 2390 },
  { day: '2026-03-11', sessions: 2310 },
  { day: '2026-03-12', sessions: 2560 },
  { day: '2026-03-13', sessions: 2680 },
];

const users = [
  { month: 'Jan', active: 800 },
  { month: 'Feb', active: 1600 },
  { month: 'Mar', active: 3200 },
  { month: 'Apr', active: 6400 },
  { month: 'May', active: 12800 },
  { month: 'Jun', active: 25600 },
];

const monthly = [
  { month: 'Jan', orders: 320, margin: 0.31 },
  { month: 'Feb', orders: 340, margin: 0.34 },
  { month: 'Mar', orders: 310, margin: 0.29 },
  { month: 'Apr', orders: 365, margin: 0.36 },
];

export default function ChartAxesExample() {
  return (
    <Stack gap={6}>
      <Chart
        data={daily}
        grid="both"
        series={[{ kind: 'area', field: 'sessions', label: 'Sessions' }]}
        size="sm"
        title="Daily sessions, time axis"
        x={{ field: 'day', type: 'time', format: { month: 'short', day: 'numeric' } }}
      />

      <Chart
        data={users}
        grid="none"
        series={[{ kind: 'line', field: 'active', label: 'Active users', markers: 'all' }]}
        size="sm"
        title="Active users, logarithmic scale"
        x={{ field: 'month' }}
        y={{ scale: 'log', format: { notation: 'compact' } }}
      />

      <Chart
        data={monthly}
        series={[
          { kind: 'bar', field: 'orders', label: 'Orders' },
          { kind: 'line', field: 'margin', label: 'Margin', axis: 'end', markers: 'all' },
        ]}
        size="sm"
        title="Orders and margin, two axes"
        x={{ field: 'month' }}
        y={[{ label: 'Orders' }, { label: 'Margin', format: { style: 'percent' } }]}
      />
    </Stack>
  );
}
