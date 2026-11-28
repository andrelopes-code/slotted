import { Component } from '@angular/core';
import { SlUpload } from '@slotted/angular/upload';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { fileKind } from '@slotted/core/upload';
import type { UploadAdapter, UploadFile } from '@slotted/core/upload';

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

@Component({
  selector: 'app-upload-transfer',
  imports: [SlUpload, SlButton, SlInline, SlStack],
  template: `
    <div slStack [gap]="4">
      <div
        #upload="slUpload"
        [adapter]="adapter"
        [autoUpload]="false"
        [concurrency]="2"
        [files]="files"
        [retries]="1"
        [retryDelay]="500"
        label="Supplier documents"
        multiple
        slUpload
      ></div>

      <div slInline>
        <button slButton type="button" (click)="upload.upload()">Send the documents</button>
      </div>
    </div>
  `,
})
export class UploadTransferExample {
  readonly adapter = adapter;
  readonly files = files;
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
