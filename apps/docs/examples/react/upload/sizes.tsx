import { Upload } from '@slotted/react/upload';
import { Stack } from '@slotted/react/stack';
import type { FileKind, UploadFile } from '@slotted/react/upload';

const small: UploadFile[] = [claimFile('pick-list-0914.csv', 48_000, 'spreadsheet')];
const medium: UploadFile[] = [claimFile('receiving-note-4417.docx', 86_000, 'document')];
const large: UploadFile[] = [claimFile('carrier-contract-2026.pdf', 1_900_000, 'pdf')];

export default function UploadSizesExample() {
  return (
    <Stack gap={5}>
      <Upload defaultFiles={small} label="sm: a row in a dense table" size="sm" variant="field" />

      <Upload defaultFiles={medium} label="md: a form" size="md" variant="field" />

      <Upload defaultFiles={large} label="lg: a page of its own" size="lg" variant="field" />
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
