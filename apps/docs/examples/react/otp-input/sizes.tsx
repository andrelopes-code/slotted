import { Field, FieldLabel } from '@slotted/react/field';
import { OtpInput } from '@slotted/react/otp-input';
import { Stack } from '@slotted/react/stack';

export default function OtpInputSizes() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Dock PIN</FieldLabel>
        <OtpInput length={4} size="sm" />
      </Field>
      <Field>
        <FieldLabel>Delivery code</FieldLabel>
        <OtpInput size="md" />
      </Field>
      <Field>
        <FieldLabel>Return authorization</FieldLabel>
        <OtpInput size="lg" />
      </Field>
    </Stack>
  );
}
