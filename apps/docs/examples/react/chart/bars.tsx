import { Chart } from '@slotted/react/chart';
import { Stack } from '@slotted/react/stack';

const orders = [
  { month: 'Jan', store: 320, web: 210, marketplace: 140 },
  { month: 'Feb', store: 340, web: 245, marketplace: 150 },
  { month: 'Mar', store: 310, web: 270, marketplace: 190 },
  { month: 'Apr', store: 365, web: 310, marketplace: 220 },
];

const regions = [
  { region: 'North America', revenue: 412 },
  { region: 'Europe', revenue: 318 },
  { region: 'Asia Pacific', revenue: 226 },
  { region: 'Latin America', revenue: 94 },
];

export default function ChartBarsExample() {
  return (
    <Stack gap={6}>
      <Chart
        data={orders}
        series={[
          { kind: 'bar', field: 'store', label: 'Store' },
          { kind: 'bar', field: 'web', label: 'Web' },
          { kind: 'bar', field: 'marketplace', label: 'Marketplace' },
        ]}
        size="sm"
        title="Orders by channel, grouped"
        x={{ field: 'month' }}
      />

      <Chart
        data={orders}
        series={[
          { kind: 'bar', field: 'store', label: 'Store', stack: 'total' },
          { kind: 'bar', field: 'web', label: 'Web', stack: 'total' },
          { kind: 'bar', field: 'marketplace', label: 'Marketplace', stack: 'total' },
        ]}
        size="sm"
        title="Orders by channel, stacked"
        x={{ field: 'month' }}
      />

      <Chart
        data={regions}
        orientation="horizontal"
        series={[{ kind: 'bar', field: 'revenue', label: 'Revenue', labels: true }]}
        size="sm"
        title="Revenue by region, horizontal"
        x={{ field: 'region' }}
      />
    </Stack>
  );
}
