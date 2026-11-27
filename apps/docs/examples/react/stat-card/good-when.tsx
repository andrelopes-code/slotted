import { Grid } from '@slotted/react/grid';
import {
  StatCard,
  StatCardComparison,
  StatCardDelta,
  StatCardFigure,
  StatCardHeader,
  StatCardLabel,
  StatCardValue,
} from '@slotted/react/stat-card';

const CARDS = [
  { label: 'Fill rate', value: '96.1%', delta: 0.032, goodWhen: 'up', note: 'Higher is better' },
  { label: 'Stockouts', value: '38', delta: -0.18, goodWhen: 'down', note: 'Lower is better' },
  { label: 'Lead time', value: '5.2 days', delta: 0.18, goodWhen: 'down', note: 'Lower is better' },
  { label: 'Open orders', value: '1,510', delta: -0.061, goodWhen: 'up', note: 'Higher is better' },
  { label: 'Pick accuracy', value: '99.2%', delta: 0, goodWhen: 'up', note: 'Higher is better' },
  {
    label: 'Purchase orders',
    value: '212',
    delta: 0.094,
    goodWhen: 'none',
    note: 'No preferred way',
  },
] as const;

export default function StatCardGoodWhen() {
  return (
    <Grid columns={2} gap={4}>
      {CARDS.map((card) => (
        <StatCard key={card.label} delta={card.delta} goodWhen={card.goodWhen}>
          <StatCardHeader>
            <StatCardLabel>{card.label}</StatCardLabel>
          </StatCardHeader>
          <StatCardFigure>
            <StatCardValue value={card.value} />
            <StatCardDelta />
            <StatCardComparison>{card.note}</StatCardComparison>
          </StatCardFigure>
        </StatCard>
      ))}
    </Grid>
  );
}
