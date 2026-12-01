import {
  StatCard,
  StatCardComparison,
  StatCardDelta,
  StatCardFigure,
  StatCardGroup,
  StatCardHeader,
  StatCardLabel,
  StatCardValue,
} from '@slotted/react/stat-card';

const FIGURES = [
  { label: 'Open balance', value: 38000, note: 'Of a total line of $38,000.00' },
  {
    label: 'Overdue',
    value: 4120,
    note: 'Three invoices past 30 days',
    delta: 0.12,
    attention: 'danger',
  },
  { label: 'Paid this month', value: 12900, note: 'Eleven invoices', delta: -0.04 },
] as const;

export default function StatCardGroupExample() {
  return (
    <StatCardGroup>
      {FIGURES.map((figure) => (
        <StatCard
          key={figure.label}
          size="sm"
          {...('attention' in figure ? { attention: figure.attention } : {})}
          {...('delta' in figure ? { delta: figure.delta } : {})}
          goodWhen="down"
        >
          <StatCardHeader>
            <StatCardLabel>{figure.label}</StatCardLabel>
          </StatCardHeader>
          <StatCardFigure>
            <StatCardValue value={figure.value} />
            {'delta' in figure ? <StatCardDelta /> : null}
            <StatCardComparison>{figure.note}</StatCardComparison>
          </StatCardFigure>
        </StatCard>
      ))}
    </StatCardGroup>
  );
}
