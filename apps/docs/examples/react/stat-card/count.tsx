import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import {
  StatCard,
  StatCardComparison,
  StatCardFigure,
  StatCardHeader,
  StatCardLabel,
  StatCardPeriod,
  StatCardValue,
} from '@slotted/react/stat-card';

const USD = { style: 'currency', currency: 'USD', maximumFractionDigits: 0 } as const;

export default function StatCardCount() {
  const [revenue, setRevenue] = useState(184200);

  function handleBook() {
    setRevenue((current) => current + 2450);
  }

  return (
    <Stack gap={4}>
      <StatCard>
        <StatCardHeader>
          <StatCardLabel>Revenue today</StatCardLabel>
        </StatCardHeader>
        <StatCardFigure>
          <StatCardValue formatOptions={USD} transition="count" value={revenue} />
          <StatCardComparison>
            from $171,800 <StatCardPeriod>yesterday</StatCardPeriod>
          </StatCardComparison>
        </StatCardFigure>
      </StatCard>

      <Inline>
        <Button onClick={handleBook}>Book an order</Button>
      </Inline>
    </Stack>
  );
}
