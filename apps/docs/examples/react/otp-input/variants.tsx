import { Field, FieldLabel } from '@slotted/react/field';
import { OtpInput } from '@slotted/react/otp-input';
import { Stack } from '@slotted/react/stack';

export default function OtpInputVariants() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Outline</FieldLabel>
        <OtpInput defaultValue="482" variant="outline" />
      </Field>
      <Field>
        <FieldLabel>Subtle</FieldLabel>
        <OtpInput defaultValue="482" variant="subtle" />
      </Field>
    </Stack>
  );
}
