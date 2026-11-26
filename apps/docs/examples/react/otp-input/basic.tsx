import { Field, FieldDescription, FieldLabel } from '@slotted/react/field';
import { OtpInput } from '@slotted/react/otp-input';

export default function OtpInputBasic() {
  return (
    <Field>
      <FieldLabel>Verification code</FieldLabel>
      <OtpInput groups={[3, 3]} name="code" />
      <FieldDescription>Enter the six digits sent to +1 206 •••-4821.</FieldDescription>
    </Field>
  );
}
