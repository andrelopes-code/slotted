import { Grid } from '@slotted/react/grid';
import {
  StatCard,
  StatCardComparison,
  StatCardDelta,
  StatCardFigure,
  StatCardHeader,
  StatCardLabel,
  StatCardMessage,
  StatCardValue,
} from '@slotted/react/stat-card';

const CARDS = [
  { status: 'ready', label: 'Return rate', value: '2.4%', message: '' },
  {
    status: 'empty',
    label: 'Customer churn',
    value: '3.1%',
    message: 'No data for this period yet.',
  },
  {
    status: 'error',
    label: 'Carrier on-time rate',
    value: '94.0%',
    message: 'The carrier service did not answer.',
  },
] as const;

export default function StatCardStatusExample() {
  return (
    <Grid gap={4} minItemWidth="sm">
      {CARDS.map((card) => (
        <StatCard key={card.status} delta={-0.003} goodWhen="down" status={card.status}>
          <StatCardHeader>
            <StatCardLabel>{card.label}</StatCardLabel>
          </StatCardHeader>
          <StatCardFigure>
            <StatCardValue value={card.value} />
            <StatCardDelta />
            <StatCardComparison>from 2.7% last week</StatCardComparison>
          </StatCardFigure>
          <StatCardMessage>{card.message}</StatCardMessage>
        </StatCard>
      ))}
    </Grid>
  );
}
