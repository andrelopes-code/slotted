import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { OtpInput } from '@slotted/react/otp-input';

export default function OtpInputMask() {
  return (
    <Field>
      <FieldLabel>Authorization PIN</FieldLabel>
      <OtpInput attached autoComplete="off" defaultValue="539" length={4} mask />
      <FieldDescription>Required to release a held shipment.</FieldDescription>
    </Field>
  );
}
