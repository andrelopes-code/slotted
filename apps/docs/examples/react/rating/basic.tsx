import { Rating } from '@slotted/react/rating';

const WORDS = ['No rating', 'Terrible', 'Poor', 'Fair', 'Good', 'Excellent'];

export default function RatingBasic() {
  return (
    <Rating
      aria-label="Delivery experience"
      caption={({ preview, value }) => WORDS[preview ?? value ?? 0]}
      defaultValue={4}
    />
  );
}
