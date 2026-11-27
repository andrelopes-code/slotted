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
import { Text } from '@slotted/react/typography';

const LAYOUTS = ['inline', 'stacked'] as const;

const OPEN_ORDERS = [1290, 1312, 1301, 1340, 1388, 1427, 1451, 1510];

export default function StatCardLayout() {
  return (
    <Stack gap={6}>
      {LAYOUTS.map((layout) => (
        <Stack key={layout} gap={3}>
          <Text size="sm" tone="muted">{`layout: ${layout}`}</Text>

          <StatCard delta={0.124} layout={layout}>
            <StatCardHeader>
              <StatCardLabel>Open orders</StatCardLabel>
            </StatCardHeader>
            <StatCardFigure>
              <StatCardValue value={1510} />
              <StatCardDelta />
              <StatCardComparison>
                from 1,343 <StatCardPeriod>last week</StatCardPeriod>
              </StatCardComparison>
            </StatCardFigure>
            <StatCardTrend>
              <Sparkline data={OPEN_ORDERS} label="Open orders" />
            </StatCardTrend>
          </StatCard>
        </Stack>
      ))}
    </Stack>
  );
}
