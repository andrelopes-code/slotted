import { Rating } from '@slotted/react/rating';
import { Stack } from '@slotted/react/stack';

export default function RatingStates() {
  return (
    <Stack gap={4}>
      <Rating
        aria-label="Rating from the last audit"
        caption="Read-only"
        defaultValue={4}
        readOnly
      />
      <Rating aria-label="Closed review" caption="Disabled" defaultValue={2} disabled />
      <Rating aria-label="Supplier rating" caption="Invalid and required" invalid required />
    </Stack>
  );
}
