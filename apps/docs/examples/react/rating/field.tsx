import { Field, FieldDescription, FieldError, FieldLabel } from '@slotted/react/field';
import { Rating } from '@slotted/react/rating';
import { Stack } from '@slotted/react/stack';

export default function RatingField() {
  return (
    <Stack gap={5}>
      <Field required>
        <FieldLabel>Delivery experience</FieldLabel>
        <Rating defaultValue={4} />
        <FieldDescription>From one star, poor, to five, excellent.</FieldDescription>
      </Field>
      <Field invalid required size="sm">
        <FieldLabel>Packaging condition</FieldLabel>
        <Rating />
        <FieldError>Choose a rating before sending the review.</FieldError>
      </Field>
    </Stack>
  );
}
