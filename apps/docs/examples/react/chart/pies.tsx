import { Chart } from '@slotted/react/chart';
import { Stack } from '@slotted/react/stack';

const regions = [
  { region: 'North America', revenue: 412, slot: 1 },
  { region: 'Europe', revenue: 318, slot: 2 },
  { region: 'Asia Pacific', revenue: 226, slot: 3 },
  { region: 'Latin America', revenue: 94, slot: 5 },
];

const tickets = [
  { status: 'Open', count: 24, tone: 'warning' },
  { status: 'Waiting on customer', count: 41, tone: 'info' },
  { status: 'Resolved', count: 132, tone: 'success' },
  { status: 'Escalated', count: 9, tone: 'danger' },
];

export default function ChartPiesExample() {
  return (
    <Stack gap={6}>
      <Chart
        data={regions}
        series={[
          { kind: 'pie', field: 'revenue', label: 'Revenue', labels: true, slotField: 'slot' },
        ]}
        title="Revenue by region"
        x={{ field: 'region' }}
      />

      <Chart
        data={tickets}
        legendValues
        series={[
          { kind: 'pie', field: 'count', label: 'Tickets', innerRadius: 0.64, toneField: 'tone' },
        ]}
        title="Support tickets by status"
        x={{ field: 'status' }}
      />
    </Stack>
  );
}
