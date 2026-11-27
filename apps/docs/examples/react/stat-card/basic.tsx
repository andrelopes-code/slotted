import {
  StatCard,
  StatCardComparison,
  StatCardDelta,
  StatCardFigure,
  StatCardHeader,
  StatCardLabel,
  StatCardPeriod,
  StatCardValue,
} from '@slotted/react/stat-card';

export default function StatCardBasic() {
  return (
    <StatCard delta={0.124}>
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
    </StatCard>
  );
}
