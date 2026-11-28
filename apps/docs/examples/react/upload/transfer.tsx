import { Upload } from '@slotted/react/upload';
import { useRef } from 'react';
import { Button } from '@slotted/react/button';
import { Inline } from '@slotted/react/inline';
import { Stack } from '@slotted/react/stack';
import { fileKind } from '@slotted/core/upload';
import type { UploadAdapter } from '@slotted/core/upload';
import type { UploadFile, UploadHandle } from '@slotted/react/upload';

const files: UploadFile[] = [
  heldFile(heldPdf('supplier-invoices-0914.pdf', 640_000), 'ready'),
  heldFile(heldPdf('receiving-photos-0914.zip', 1_200_000), 'ready'),
  heldFile(heldPdf('supplier-invoices-corrupt.csv', 52_000), 'ready'),
];

const adapter: UploadAdapter = {
  async send(file, { progress, signal }) {
    for (let step = 1; step <= 10; step += 1) {
      await new Promise((resolve) => setTimeout(resolve, 300));
      if (signal.aborted) throw new DOMException('Aborted', 'AbortError');
      progress((file.size * step) / 10, file.size);
    }
    if (file.name.includes('corrupt')) throw new Error('The server refused the file.');
  },
};

export default function UploadTransferExample() {
  const upload = useRef<UploadHandle>(null);

  function handleSend() {
    upload.current?.upload();
  }

  return (
    <Stack gap={4}>
      <Upload
        adapter={adapter}
        autoUpload={false}
        concurrency={2}
        defaultFiles={files}
        handleRef={upload}
        label="Supplier documents"
        multiple
        retries={1}
        retryDelay={500}
      />

      <Inline>
        <Button onClick={handleSend}>Send the documents</Button>
      </Inline>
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

function heldPdf(name: string, size: number): File {
  return new File([new Uint8Array(size)], name, { lastModified: 1_757_500_000_000, type: '' });
}
