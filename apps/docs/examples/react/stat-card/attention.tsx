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
  {
    label: 'Pick backlog',
    value: 412,
    delta: 0.05,
    note: 'Warning above 400 lines',
    attention: 'warning',
  },
  {
    label: 'Dock-to-stock hours',
    value: 31,
    delta: 0.12,
    note: 'Danger above 24 hours',
    attention: 'danger',
  },
] as const;

export default function StatCardAttention() {
  return (
    <Grid gap={4} minItemWidth="sm">
      {CARDS.map((card) => (
        <StatCard key={card.label} attention={card.attention} delta={card.delta} goodWhen="down">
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
