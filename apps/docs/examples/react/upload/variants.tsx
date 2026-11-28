import { Upload } from '@slotted/react/upload';
import { Stack } from '@slotted/react/stack';
import type { FileKind, UploadFile } from '@slotted/react/upload';

const dropzoneFiles: UploadFile[] = [claimFile('purchase-order-4417.pdf', 248_000, 'pdf')];
const fieldFiles: UploadFile[] = [claimFile('signed-delivery-note-5120.pdf', 512_000, 'pdf')];

export default function UploadVariantsExample() {
  return (
    <Stack gap={5}>
      <Upload
        defaultFiles={dropzoneFiles}
        label="Supporting documents"
        multiple
        variant="dropzone"
      />

      <Upload label="Attach a file" variant="button" />

      <Upload defaultFiles={fieldFiles} label="Proof of delivery" variant="field" />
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
