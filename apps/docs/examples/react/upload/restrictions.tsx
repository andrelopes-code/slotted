import { Upload } from '@slotted/react/upload';
import { Stack } from '@slotted/react/stack';
import { useState } from 'react';
import { Text } from '@slotted/react/typography';
import type { FileKind, UploadFile } from '@slotted/react/upload';

const files: UploadFile[] = [
  claimFile('inventory-export-full.csv', 52_000_000, 'spreadsheet', 'rejected', 0, 'size'),
];

export default function UploadRestrictionsExample() {
  const [refused, setRefused] = useState(0);

  return (
    <Stack gap={3}>
      <Upload
        accept="application/pdf,image/*"
        defaultFiles={files}
        label="Supplier documents"
        maxFiles={3}
        maxSize={10 * 1024 * 1024}
        maxTotalSize={25 * 1024 * 1024}
        minSize={1}
        multiple
        onReject={(rejected) => setRefused((count) => count + rejected.length)}
      />

      <Text size="sm" tone="muted">
        {`Refused in this session: ${refused}`}
      </Text>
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
