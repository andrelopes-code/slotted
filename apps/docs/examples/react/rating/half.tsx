import { Rating } from '@slotted/react/rating';

export default function RatingHalf() {
  return (
    <Rating
      aria-label="Packaging condition"
      caption={({ preview, value }) => preview ?? value ?? 'No rating'}
      defaultValue={3.5}
      step={0.5}
    />
  );
}
