import { Grid } from '@slotted/react/grid';
import {
  StatCard,
  StatCardDelta,
  StatCardFigure,
  StatCardHeader,
  StatCardLabel,
  StatCardValue,
} from '@slotted/react/stat-card';

const CARDS = [
  { fill: 'outline', label: 'Open orders', value: '1,510', delta: 0.124 },
  { fill: 'elevated', label: 'Orders shipped', value: '1,284', delta: 0.041 },
  { fill: 'subtle', label: 'Pick accuracy', value: '99.2%', delta: 0.003 },
  { fill: 'plain', label: 'Return rate', value: '2.4%', delta: -0.003 },
] as const;

export default function StatCardFill() {
  return (
    <Grid columns={2} gap={4}>
      {CARDS.map((card) => (
        <StatCard
          key={card.fill}
          delta={card.delta}
          fill={card.fill}
          goodWhen={card.label === 'Return rate' ? 'down' : 'up'}
        >
          <StatCardHeader>
            <StatCardLabel>{card.label}</StatCardLabel>
          </StatCardHeader>
          <StatCardFigure>
            <StatCardValue value={card.value} />
            <StatCardDelta />
          </StatCardFigure>
        </StatCard>
      ))}
    </Grid>
  );
}
