import { Chart } from '@slotted/react/chart';
import { Stack } from '@slotted/react/stack';

const weekly = [
  { week: 'W1', orders: 120, stock: 900, store: 60, web: 30, marketplace: 30 },
  { week: 'W2', orders: 138, stock: 780, store: 62, web: 32, marketplace: 44 },
  { week: 'W3', orders: 131, stock: 1020, store: 58, web: 36, marketplace: 37 },
  { week: 'W4', orders: 156, stock: 860, store: 55, web: 40, marketplace: 61 },
  { week: 'W5', orders: 149, stock: 940, store: 54, web: 42, marketplace: 53 },
  { week: 'W6', orders: 172, stock: 820, store: 52, web: 46, marketplace: 74 },
];

export default function ChartAreasExample() {
  return (
    <Stack gap={6}>
      <Chart
        data={weekly}
        series={[{ kind: 'line', field: 'orders', label: 'Orders' }]}
        size="sm"
        title="Orders per week, linear"
        x={{ field: 'week' }}
      />

      <Chart
        data={weekly}
        series={[
          { kind: 'area', field: 'store', label: 'Store', stack: 'total', curve: 'monotone' },
          { kind: 'area', field: 'web', label: 'Web', stack: 'total', curve: 'monotone' },
          {
            kind: 'area',
            field: 'marketplace',
            label: 'Marketplace',
            stack: 'total',
            curve: 'monotone',
          },
        ]}
        size="sm"
        stackMode="percent"
        title="Share of orders by channel, monotone"
        x={{ field: 'week' }}
      />

      <Chart
        data={weekly}
        series={[
          { kind: 'line', field: 'stock', label: 'Units in stock', curve: 'step', markers: 'all' },
        ]}
        size="sm"
        title="Stock on hand, step"
        x={{ field: 'week' }}
      />
    </Stack>
  );
}
