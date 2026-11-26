import { Glyph, Icon } from '@slotted/react/icon';
import { Rating } from '@slotted/react/rating';

export default function RatingSymbol() {
  return (
    <Rating
      aria-label="Warehouse cleanliness"
      defaultValue={3}
      renderSymbol={() => (
        <Icon>
          <Glyph name="circle" />
        </Icon>
      )}
      tone="success"
    />
  );
}
