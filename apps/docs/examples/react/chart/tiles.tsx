import { Chart } from '@slotted/react/chart';
import { Grid } from '@slotted/react/grid';

const monthly = [
  { month: 'Jan', revenue: 42 },
  { month: 'Feb', revenue: 48 },
  { month: 'Mar', revenue: 45 },
  { month: 'Apr', revenue: 53 },
  { month: 'May', revenue: 61 },
  { month: 'Jun', revenue: 58 },
];

const orders = [
  { month: 'Jan', store: 320, web: 210, marketplace: 140 },
  { month: 'Feb', store: 340, web: 245, marketplace: 150 },
  { month: 'Mar', store: 310, web: 270, marketplace: 190 },
  { month: 'Apr', store: 365, web: 310, marketplace: 220 },
];

const deliveries = [
  { month: 'Jan', delivered: 910, late: 64 },
  { month: 'Feb', delivered: 980, late: 52 },
  { month: 'Mar', delivered: 1020, late: 71 },
  { month: 'Apr', delivered: 1105, late: 48 },
];

export default function ChartTilesExample() {
  return (
    <Grid columns={2} gap={4}>
      <Chart
        data={monthly}
        description="Last 6 months"
        series={[{ kind: 'line', field: 'revenue', label: 'Revenue', markers: 'last' }]}
        size="sm"
        title="Revenue"
        toolbar="hover"
        variant="card"
        x={{ field: 'month' }}
      />

      <Chart
        data={orders}
        description="Ordered by volume"
        palette="sequential"
        series={[
          { kind: 'bar', field: 'store', label: 'Store' },
          { kind: 'bar', field: 'web', label: 'Web' },
          { kind: 'bar', field: 'marketplace', label: 'Marketplace' },
        ]}
        size="sm"
        title="Orders by channel"
        toolbar="none"
        variant="card"
        x={{ field: 'month' }}
      />

      <Chart
        data={orders}
        palette="focus"
        series={[
          { kind: 'line', field: 'web', label: 'Web' },
          { kind: 'line', field: 'store', label: 'Store' },
          { kind: 'line', field: 'marketplace', label: 'Marketplace' },
        ]}
        size="sm"
        title="Web against the other channels"
        toolbar="none"
        variant="card"
        x={{ field: 'month' }}
      />

      <Chart
        data={deliveries}
        series={[
          { kind: 'bar', field: 'delivered', label: 'Delivered', slot: 5 },
          { kind: 'bar', field: 'late', label: 'Late', tone: 'danger' },
        ]}
        size="sm"
        texture
        title="Deliveries"
        toolbar="none"
        variant="card"
        x={{ field: 'month' }}
      />
    </Grid>
  );
}
