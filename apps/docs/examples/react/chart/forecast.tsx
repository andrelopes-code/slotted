import { Chart } from '@slotted/react/chart';

const monthly = [
  { month: 'Jan', actual: 42, forecast: null, low: null, high: null },
  { month: 'Feb', actual: 48, forecast: null, low: null, high: null },
  { month: 'Mar', actual: 45, forecast: null, low: null, high: null },
  { month: 'Apr', actual: 53, forecast: null, low: null, high: null },
  { month: 'May', actual: 61, forecast: null, low: null, high: null },
  { month: 'Jun', actual: 58, forecast: 58, low: 58, high: 58 },
  { month: 'Jul', actual: null, forecast: 63, low: 57, high: 69 },
  { month: 'Aug', actual: null, forecast: 68, low: 58, high: 78 },
];

export default function ChartForecastExample() {
  return (
    <Chart
      annotations={[
        { kind: 'band', from: 50, to: 60, label: 'Target corridor', tone: 'success' },
        { kind: 'line', value: 70, label: 'Capacity', tone: 'warning' },
        { kind: 'line', axis: 'x', value: 'Apr', label: 'Price change' },
      ]}
      data={monthly}
      series={[
        {
          id: 'actual',
          kind: 'line',
          field: 'actual',
          label: 'Actual',
          endLabel: { strong: true },
        },
        {
          id: 'forecast',
          kind: 'line',
          field: 'forecast',
          label: 'Forecast',
          stroke: 'dashed',
          endLabel: true,
        },
        { kind: 'range', lower: 'low', upper: 'high', label: 'Likely range', of: 'forecast' },
      ]}
      size="lg"
      title="Revenue forecast"
      x={{ field: 'month' }}
    />
  );
}
