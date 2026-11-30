import { Grid } from '@slotted/react/grid';
import { Sparkline } from '@slotted/react/sparkline';
import {
  StatCard,
  StatCardDefaultsProvider,
  StatCardFigure,
  StatCardHeader,
  StatCardLabel,
  StatCardTrend,
  StatCardValue,
} from '@slotted/react/stat-card';

const CARDS = [
  { tone: 'neutral', label: 'Backorders', value: '38', data: [41, 44, 40, 43, 39, 41, 38] },
  { tone: 'accent', label: 'Web orders', value: '612', data: [540, 566, 551, 580, 597, 604, 612] },
  {
    tone: 'secondary',
    label: 'Wholesale',
    value: '148',
    data: [132, 129, 140, 137, 144, 151, 148],
  },
  { tone: 'info', label: 'Marketplace', value: '395', data: [350, 362, 371, 366, 380, 388, 395] },
  { tone: 'success', label: 'Fill rate', value: '96.1%', data: [92.8, 93.4, 93.1, 94, 95.2, 96.1] },
  { tone: 'warning', label: 'Late pickups', value: '14', data: [6, 8, 7, 10, 12, 11, 14] },
  { tone: 'danger', label: 'Payment failures', value: '9', data: [2, 3, 2, 5, 4, 7, 9] },
] as const;

export default function StatCardTone() {
  return (
    <StatCardDefaultsProvider layout="stacked" size="sm">
      <Grid gap={4} minItemWidth="sm">
        {CARDS.map((card) => (
          <StatCard key={card.tone} tone={card.tone}>
            <StatCardHeader>
              <StatCardLabel>{card.label}</StatCardLabel>
            </StatCardHeader>
            <StatCardFigure>
              <StatCardValue value={card.value} />
            </StatCardFigure>
            <StatCardTrend>
              <Sparkline data={card.data} label={card.label} />
            </StatCardTrend>
          </StatCard>
        ))}
      </Grid>
    </StatCardDefaultsProvider>
  );
}
