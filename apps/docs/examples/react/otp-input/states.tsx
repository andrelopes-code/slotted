import { Field, FieldDescription, FieldError, FieldLabel } from '@slotted/react/field';
import { OtpInput } from '@slotted/react/otp-input';
import { Stack } from '@slotted/react/stack';

export default function OtpInputStates() {
  return (
    <Stack gap={5}>
      <Field invalid>
        <FieldLabel>Delivery code</FieldLabel>
        <OtpInput defaultValue="482910" groups={[3, 3]} />
        <FieldError>The code does not match the one sent to this phone.</FieldError>
      </Field>
      <Field readOnly>
        <FieldLabel>Pickup code</FieldLabel>
        <OtpInput defaultValue="482915" groups={[3, 3]} />
        <FieldDescription>Issued with the shipment and fixed after that.</FieldDescription>
      </Field>
      <Field disabled>
        <FieldLabel>Return authorization</FieldLabel>
        <OtpInput defaultValue="48" groups={[3, 3]} />
        <FieldDescription>Available once the carrier scans the parcel.</FieldDescription>
      </Field>
    </Stack>
  );
}
