import { RatingDisplay } from '@slotted/react/rating';
import { Stack } from '@slotted/react/stack';

export default function RatingVariants() {
  return (
    <Stack gap={4}>
      <RatingDisplay count={1284} value={4.6} />
      <RatingDisplay count={1284} size="sm" value={4.6} variant="compact" />
      <RatingDisplay count={8} distribution={[3, 0, 1, 0, 4]} value={3.25} variant="histogram" />
    </Stack>
  );
}
