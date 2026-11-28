import { Upload } from '@slotted/react/upload';
import { Stack } from '@slotted/react/stack';
import type { FileKind, UploadFile } from '@slotted/react/upload';

const disabledFiles: UploadFile[] = [claimFile('purchase-order-4417.pdf', 248_000, 'pdf')];
const readOnlyFiles: UploadFile[] = [
  claimFile('purchase-order-4417.pdf', 248_000, 'pdf'),
  claimFile('supplier-invoice-8812.pdf', 312_000, 'pdf'),
];

export default function UploadStatesExample() {
  return (
    <Stack gap={5}>
      <Upload defaultFiles={disabledFiles} disabled label="Disabled" multiple />

      <Upload defaultFiles={readOnlyFiles} label="Read-only" multiple readOnly />

      <Upload invalid label="Invalid and required" required />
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
