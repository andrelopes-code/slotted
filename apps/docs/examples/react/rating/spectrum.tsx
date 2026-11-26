import { RatingSummary } from '@slotted/react/rating';
import { Stack } from '@slotted/react/stack';

export default function RatingSpectrum() {
  return (
    <Stack gap={6}>
      <RatingSummary
        aria-label="Trail boots ratings"
        counts={[9, 18, 47, 158, 1052]}
        variant="spectrum"
      />
      <RatingSummary
        aria-label="Camp stove ratings"
        counts={[40, 12, 10, 14, 60]}
        variant="spectrum"
      />
      <RatingSummary aria-label="Rain jacket ratings" counts={[0, 1, 2, 4, 5]} variant="spectrum" />
    </Stack>
  );
}
