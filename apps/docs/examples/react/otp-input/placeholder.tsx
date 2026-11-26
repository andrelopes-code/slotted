import { Field, FieldLabel } from '@slotted/react/field';
import { OtpInput } from '@slotted/react/otp-input';
import { Stack } from '@slotted/react/stack';

export default function OtpInputPlaceholder() {
  return (
    <Stack gap={5}>
      <Field>
        <FieldLabel>Delivery code</FieldLabel>
        <OtpInput placeholder="0" />
      </Field>
      <Field>
        <FieldLabel>Backup code</FieldLabel>
        <OtpInput length={8} placeholder="A1B2C3D4" type="alphanumeric" />
      </Field>
    </Stack>
  );
}
