import { useState } from 'react';

import { Chart } from '@slotted/react/chart';
import { Stack } from '@slotted/react/stack';

const monthly = [
  { month: 'Jan', revenue: 42, cost: 30 },
  { month: 'Feb', revenue: 48, cost: 32 },
  { month: 'Mar', revenue: 45, cost: 35 },
  { month: 'Apr', revenue: 53, cost: 34 },
];

export default function ChartStatesExample() {
  const [failed, setFailed] = useState(true);

  return (
    <Stack gap={6}>
      <Chart
        data={monthly}
        loading
        series={[
          { kind: 'line', field: 'revenue', label: 'Revenue' },
          { kind: 'line', field: 'cost', label: 'Cost' },
        ]}
        size="sm"
        title="Loading"
        x={{ field: 'month' }}
      />

      <Chart
        data={[]}
        series={[{ kind: 'line', field: 'revenue', label: 'Revenue' }]}
        size="sm"
        title="No data"
        x={{ field: 'month' }}
      />

      <Chart
        data={monthly}
        defaultHidden={['revenue', 'cost']}
        series={[
          { kind: 'line', field: 'revenue', label: 'Revenue' },
          { kind: 'line', field: 'cost', label: 'Cost' },
        ]}
        size="sm"
        title="Every series hidden"
        x={{ field: 'month' }}
      />

      <Chart
        data={monthly}
        error={failed}
        onRetry={() => {
          setFailed(false);
        }}
        series={[{ kind: 'line', field: 'revenue', label: 'Revenue' }]}
        size="sm"
        title="Failed, then retried"
        x={{ field: 'month' }}
      />
    </Stack>
  );
}
