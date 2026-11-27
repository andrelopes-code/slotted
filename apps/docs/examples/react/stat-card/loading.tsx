import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Grid } from '@slotted/react/grid';
import { Inline } from '@slotted/react/inline';
import { Sparkline } from '@slotted/react/sparkline';
import { Stack } from '@slotted/react/stack';
import {
  StatCard,
  StatCardComparison,
  StatCardDelta,
  StatCardFigure,
  StatCardHeader,
  StatCardLabel,
  StatCardPeriod,
  StatCardTrend,
  StatCardValue,
} from '@slotted/react/stat-card';

const CARDS = [
  { label: 'Open orders', value: 1510, delta: 0.124, data: [1290, 1312, 1301, 1340, 1427, 1510] },
  {
    label: 'Orders shipped',
    value: 1284,
    delta: 0.041,
    data: [1180, 1204, 1196, 1240, 1262, 1284],
  },
] as const;

export default function StatCardLoading() {
  const [loading, setLoading] = useState(true);

  function handleToggle() {
    setLoading((current) => !current);
  }

  return (
    <Stack gap={4}>
      <Inline>
        <Button onClick={handleToggle}>{loading ? 'Show values' : 'Show loading'}</Button>
      </Inline>

      <Grid gap={4} minItemWidth="xs">
        {CARDS.map((card) => (
          <StatCard key={card.label} delta={card.delta} loading={loading}>
            <StatCardHeader>
              <StatCardLabel>{card.label}</StatCardLabel>
            </StatCardHeader>
            <StatCardFigure>
              <StatCardValue value={card.value} />
              <StatCardDelta />
              <StatCardComparison>
                from last week <StatCardPeriod>Mon to Sun</StatCardPeriod>
              </StatCardComparison>
            </StatCardFigure>
            <StatCardTrend>
              <Sparkline data={card.data} label={card.label} />
            </StatCardTrend>
          </StatCard>
        ))}
      </Grid>
    </Stack>
  );
}
