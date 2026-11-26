import { Rating, RatingProvider } from '@slotted/react/rating';
import { Stack } from '@slotted/react/stack';

export default function RatingProviderExample() {
  return (
    <RatingProvider clearable={false} max={10} size="lg" tone="info">
      <Stack gap={4}>
        <Rating aria-label="Likelihood to reorder" defaultValue={8} />
        <Rating aria-label="Carrier punctuality" defaultValue={2} max={5} tone="danger" />
      </Stack>
    </RatingProvider>
  );
}
