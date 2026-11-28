import { Upload } from '@slotted/react/upload';
import { Stack } from '@slotted/react/stack';
import { fileKind } from '@slotted/core/upload';
import type { UploadFile } from '@slotted/react/upload';

const files: UploadFile[] = [
  heldFile(
    new File(
      ['Receiving note 4417\nPO 4417: 24 of 24 cartons received, none damaged.\n'],
      'receiving-note-4417.txt',
      {
        lastModified: 1_757_500_000_000,
        type: 'text/plain',
      },
    ),
  ),
  heldFile(
    new File(['Dock log 0914\n07:40 Bay 2 opened.\n08:15 Bay 2 unloaded.\n'], 'dock-log-0914.txt', {
      lastModified: 1_757_500_000_000,
      type: 'text/plain',
    }),
  ),
];

export default function UploadViewerExample() {
  return (
    <Stack gap={5}>
      <Upload defaultFiles={files} label="Name opens the viewer" multiple variant="field" />

      <Upload
        defaultFiles={files}
        label='view="none": the name is text'
        multiple
        variant="field"
        view="none"
      />
    </Stack>
  );
}

function heldFile(file: File, status: UploadFile['status'] = 'success'): UploadFile {
  return {
    key: `${file.name}:${file.size}`,
    file,
    name: file.name,
    size: file.size,
    type: file.type,
    kind: fileKind(file),
    status,
    loaded: status === 'success' ? file.size : 0,
    total: file.size,
    attempts: status === 'ready' ? 0 : 1,
  };
}
