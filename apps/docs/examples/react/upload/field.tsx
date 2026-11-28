import { Upload } from '@slotted/react/upload';
import { Field, FieldDescription, FieldError, FieldLabel } from '@slotted/react/field';
import { Stack } from '@slotted/react/stack';
import type { FileKind, UploadFile } from '@slotted/react/upload';

const held: UploadFile[] = [claimFile('signed-delivery-note-5120.pdf', 512_000, 'pdf')];

export default function UploadFieldExample() {
  return (
    <Stack gap={5}>
      <Field required>
        <FieldLabel>Proof of delivery</FieldLabel>
        <Upload defaultFiles={held} minFiles={1} variant="field" />
        <FieldDescription>The delivery note signed by the receiving clerk.</FieldDescription>
      </Field>

      <Field invalid required>
        <FieldLabel>Customs declaration</FieldLabel>
        <Upload minFiles={1} variant="field" />
        <FieldError>Attach the declaration before the shipment is released.</FieldError>
      </Field>
    </Stack>
  );
}

function claimFile(
  name: string,
  size: number,
  kind: FileKind,
  status: UploadFile['status'] = 'success',
  loaded = status === 'success' ? size : 0,
  reason?: UploadFile['reason'],
): UploadFile {
  return {
    key: `${name}:${size}`,
    name,
    size,
    type: '',
    kind,
    status,
    loaded,
    total: size,
    attempts: status === 'ready' ? 0 : 1,
    ...(reason === undefined ? {} : { reason }),
  };
}
