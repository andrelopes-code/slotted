import { Grid } from '@slotted/react/grid';
import {
  StatCard,
  StatCardDelta,
  StatCardFigure,
  StatCardHeader,
  StatCardLabel,
  StatCardUnit,
  StatCardValue,
} from '@slotted/react/stat-card';

const COMPACT_USD = { style: 'currency', currency: 'USD', notation: 'compact' } as const;
const USD = { style: 'currency', currency: 'USD' } as const;
const EUR = { style: 'currency', currency: 'EUR' } as const;

export default function StatCardFormat() {
  return (
    <Grid columns={2} gap={4}>
      <StatCard delta={0.087}>
        <StatCardHeader>
          <StatCardLabel>Revenue</StatCardLabel>
        </StatCardHeader>
        <StatCardFigure>
          <StatCardValue formatOptions={COMPACT_USD} value={1234567} />
          <StatCardDelta />
        </StatCardFigure>
      </StatCard>

      <StatCard delta={0.021}>
        <StatCardHeader>
          <StatCardLabel>Average order value</StatCardLabel>
        </StatCardHeader>
        <StatCardFigure>
          <StatCardValue emphasis="whole" formatOptions={USD} value={128.45} />
          <StatCardDelta />
        </StatCardFigure>
      </StatCard>

      <StatCard delta={0.032} locale="de-DE">
        <StatCardHeader>
          <StatCardLabel>Revenue, Hamburg</StatCardLabel>
        </StatCardHeader>
        <StatCardFigure>
          <StatCardValue formatOptions={EUR} value={48210.5} />
          <StatCardDelta />
        </StatCardFigure>
      </StatCard>

      <StatCard goodWhen="down">
        <StatCardHeader>
          <StatCardLabel>Average lead time</StatCardLabel>
        </StatCardHeader>
        <StatCardFigure>
          <StatCardValue>
            5.2<StatCardUnit>days</StatCardUnit>
          </StatCardValue>
          <StatCardDelta format="decimal" value={-0.3} />
        </StatCardFigure>
      </StatCard>
    </Grid>
  );
}
