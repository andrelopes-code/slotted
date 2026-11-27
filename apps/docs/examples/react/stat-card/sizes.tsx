import { Stack } from '@slotted/react/stack';
import {
  StatCard,
  StatCardDelta,
  StatCardFigure,
  StatCardHeader,
  StatCardLabel,
  StatCardValue,
} from '@slotted/react/stat-card';

const CARDS = [
  { size: 'sm', label: 'Pick accuracy', value: '99.2%', delta: 0.003 },
  { size: 'md', label: 'Orders shipped', value: '1,284', delta: 0.041 },
  { size: 'lg', label: 'Revenue', value: '$48,210', delta: 0.087 },
] as const;

export default function StatCardSizes() {
  return (
    <Stack gap={4}>
      {CARDS.map((card) => (
        <StatCard key={card.size} delta={card.delta} size={card.size}>
          <StatCardHeader>
            <StatCardLabel>{card.label}</StatCardLabel>
          </StatCardHeader>
          <StatCardFigure>
            <StatCardValue value={card.value} />
            <StatCardDelta />
          </StatCardFigure>
        </StatCard>
      ))}
    </Stack>
  );
}
