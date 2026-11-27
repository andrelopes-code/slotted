import { Badge } from '@slotted/react/badge';
import { Link } from '@slotted/react/link';
import { Sparkline } from '@slotted/react/sparkline';
import {
  StatCard,
  StatCardAction,
  StatCardComparison,
  StatCardDelta,
  StatCardFigure,
  StatCardHeader,
  StatCardLabel,
  StatCardPeriod,
  StatCardStatus,
  StatCardTrend,
  StatCardUnit,
  StatCardValue,
} from '@slotted/react/stat-card';

const FILL_RATE = [92.8, 93.4, 93.1, 94, 94.6, 95.2, 96.1];

export default function StatCardParts() {
  return (
    <StatCard delta={0.032}>
      <StatCardHeader>
        <StatCardLabel>Fill rate</StatCardLabel>
        <StatCardStatus>
          <Badge tone="success" variant="soft">
            Live
          </Badge>
        </StatCardStatus>
        <StatCardAction>
          <Link href="#fill-rate">Details</Link>
        </StatCardAction>
      </StatCardHeader>
      <StatCardFigure>
        <StatCardValue>
          96.1<StatCardUnit>%</StatCardUnit>
        </StatCardValue>
        <StatCardDelta />
        <StatCardComparison>
          from 93.1% <StatCardPeriod>last week</StatCardPeriod>
        </StatCardComparison>
      </StatCardFigure>
      <StatCardTrend>
        <Sparkline data={FILL_RATE} label="Fill rate" />
      </StatCardTrend>
    </StatCard>
  );
}
