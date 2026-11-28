import { Component } from '@angular/core';
import { SlUpload } from '@slotted/angular/upload';
import type { FileKind, UploadFile } from '@slotted/core/upload';

@Component({
  selector: 'app-upload-statuses',
  imports: [SlUpload],
  template: `
    <div [files]="files" [maxRows]="9" label="Warehouse documents" multiple slUpload></div>
  `,
})
export class UploadStatusesExample {
  readonly files: UploadFile[] = [
    claimFile('scan0001', 18_600_000, 'other', 'rejected', 0, 'size'),
    claimFile('cycle-count-0914.xlsx', 96_000, 'spreadsheet', 'ready'),
    claimFile('receiving-notes-0914.docx', 86_000, 'document', 'queued'),
    claimFile('dock-photo-pallet-6.jpg', 4_100_000, 'image', 'uploading', 2_542_000),
    claimFile('bay-2-unloading.mp4', 88_400_000, 'video', 'paused', 35_000_000),
    claimFile('forklift-audit-call.m4a', 11_200_000, 'audio', 'stalled', 4_800_000),
    claimFile('purchase-order-4417.pdf', 248_000, 'pdf'),
    claimFile('supplier-invoices-2026.zip', 41_800_000, 'archive', 'error', 12_000_000),
    claimFile('pallet-labels-review.pptx', 2_400_000, 'presentation', 'canceled', 600_000),
  ];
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
