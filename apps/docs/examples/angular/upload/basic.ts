import { Component } from '@angular/core';
import { SlUpload } from '@slotted/angular/upload';
import type { FileKind, UploadFile } from '@slotted/core/upload';

@Component({
  selector: 'app-upload-basic',
  imports: [SlUpload],
  template: `
    <div
      [files]="files"
      accept="application/pdf,image/*"
      description="PDF, JPEG or PNG, up to 10 MB each."
      label="Supporting documents"
      multiple
      slUpload
    ></div>
  `,
})
export class UploadBasicExample {
  readonly files: UploadFile[] = [
    claimFile('supplier-invoice-8812.pdf', 312_000, 'pdf'),
    claimFile('dock-photo-pallet-6.jpg', 4_100_000, 'image', 'uploading', 2_542_000),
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
