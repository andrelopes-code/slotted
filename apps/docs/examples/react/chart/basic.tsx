import { Chart } from '@slotted/react/chart';

const monthly = [
  { month: 'Jan', revenue: 42, cost: 30, target: 40 },
  { month: 'Feb', revenue: 48, cost: 32, target: 44 },
  { month: 'Mar', revenue: 45, cost: 35, target: 48 },
  { month: 'Apr', revenue: 53, cost: 34, target: 52 },
  { month: 'May', revenue: 61, cost: 38, target: 56 },
  { month: 'Jun', revenue: 58, cost: 41, target: 60 },
];

export default function ChartBasicExample() {
  return (
    <Chart
      data={monthly}
      description="Thousands of dollars, January to June"
      help="Revenue recognized in the month, excluding taxes."
      series={[
        { kind: 'line', field: 'revenue', label: 'Revenue', markers: 'last' },
        { kind: 'line', field: 'cost', label: 'Cost', markers: 'last' },
        { kind: 'line', field: 'target', label: 'Target', tone: 'neutral', stroke: 'dashed' },
      ]}
      title="Revenue and cost"
      x={{ field: 'month' }}
    />
  );
}
