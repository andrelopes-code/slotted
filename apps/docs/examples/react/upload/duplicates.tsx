import { Upload } from '@slotted/react/upload';
import { Stack } from '@slotted/react/stack';
import type { FileKind, UploadFile } from '@slotted/react/upload';

const held: UploadFile[] = [claimFile('purchase-order-4417.pdf', 248_000, 'pdf')];

export default function UploadDuplicatesExample() {
  return (
    <Stack gap={5}>
      <Upload defaultFiles={held} label="reject (default)" multiple variant="field" />

      <Upload defaultFiles={held} duplicates="allow" label="allow" multiple variant="field" />

      <Upload defaultFiles={held} duplicates="replace" label="replace" multiple variant="field" />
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
