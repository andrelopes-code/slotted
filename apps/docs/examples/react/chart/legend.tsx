import { useState } from 'react';

import { Chart } from '@slotted/react/chart';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const quarters = [
  {
    quarter: 'Q1',
    beverages: 82,
    bakery: 41,
    dairy: 66,
    produce: 74,
    meat: 58,
    frozen: 36,
    snacks: 49,
    household: 63,
    care: 28,
  },
  {
    quarter: 'Q2',
    beverages: 94,
    bakery: 44,
    dairy: 63,
    produce: 81,
    meat: 61,
    frozen: 33,
    snacks: 55,
    household: 60,
    care: 31,
  },
  {
    quarter: 'Q3',
    beverages: 101,
    bakery: 47,
    dairy: 69,
    produce: 88,
    meat: 64,
    frozen: 30,
    snacks: 52,
    household: 66,
    care: 35,
  },
  {
    quarter: 'Q4',
    beverages: 97,
    bakery: 52,
    dairy: 72,
    produce: 79,
    meat: 70,
    frozen: 38,
    snacks: 60,
    household: 71,
    care: 39,
  },
];

export default function ChartLegendExample() {
  const [hidden, setHidden] = useState<readonly string[]>([]);

  return (
    <Stack gap={3}>
      <Chart
        data={quarters}
        hidden={hidden}
        legendValues
        onHiddenChange={setHidden}
        series={[
          { kind: 'line', field: 'beverages', label: 'Beverages' },
          { kind: 'line', field: 'bakery', label: 'Bakery' },
          { kind: 'line', field: 'dairy', label: 'Dairy' },
          { kind: 'line', field: 'produce', label: 'Produce' },
          { kind: 'line', field: 'meat', label: 'Meat' },
          { kind: 'line', field: 'frozen', label: 'Frozen' },
          { kind: 'line', field: 'snacks', label: 'Snacks' },
          { kind: 'line', field: 'household', label: 'Household' },
          { kind: 'line', field: 'care', label: 'Personal care' },
        ]}
        title="Sales by category"
        x={{ field: 'quarter' }}
      />

      <Text size="sm" tone="muted">
        {hidden.length} of 9 categories hidden.
      </Text>
    </Stack>
  );
}
