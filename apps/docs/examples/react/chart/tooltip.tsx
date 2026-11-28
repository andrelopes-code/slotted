import { Chart } from '@slotted/react/chart';
import { Stack } from '@slotted/react/stack';

const orders = [
  { month: 'Jan', store: 320, web: 210, marketplace: 140 },
  { month: 'Feb', store: 340, web: 245, marketplace: 150 },
  { month: 'Mar', store: 310, web: 270, marketplace: 190 },
  { month: 'Apr', store: 365, web: 310, marketplace: 220 },
];

export default function ChartTooltipExample() {
  return (
    <Stack gap={6}>
      <Chart
        data={orders}
        defaultActivePoint={{ series: 'web', key: 'Mar' }}
        series={[
          { kind: 'bar', field: 'store', label: 'Store', stack: 'total' },
          { kind: 'bar', field: 'web', label: 'Web', stack: 'total' },
          { kind: 'bar', field: 'marketplace', label: 'Marketplace', stack: 'total' },
        ]}
        size="sm"
        title="trigger axis, rows sorted by value"
        tooltip={{ sort: 'desc' }}
        trigger="axis"
        x={{ field: 'month' }}
      />

      <Chart
        data={orders}
        defaultActivePoint={{ series: 'web', key: 'Mar' }}
        series={[
          { kind: 'line', field: 'store', label: 'Store' },
          { kind: 'line', field: 'web', label: 'Web' },
          { kind: 'line', field: 'marketplace', label: 'Marketplace' },
        ]}
        size="sm"
        title="trigger item, line indicator"
        tooltip={{ indicator: 'line' }}
        trigger="item"
        x={{ field: 'month' }}
      />

      <Chart
        data={orders}
        legendValues
        series={[
          { kind: 'line', field: 'store', label: 'Store' },
          { kind: 'line', field: 'web', label: 'Web' },
          { kind: 'line', field: 'marketplace', label: 'Marketplace' },
        ]}
        size="sm"
        title="trigger none, values in the legend"
        trigger="none"
        x={{ field: 'month' }}
      />
    </Stack>
  );
}
