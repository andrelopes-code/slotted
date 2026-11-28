import { Component } from '@angular/core';
import { SlUpload } from '@slotted/angular/upload';
import { SlStack } from '@slotted/angular/stack';
import type { FileKind, UploadFile } from '@slotted/core/upload';

@Component({
  selector: 'app-upload-states',
  imports: [SlUpload, SlStack],
  template: `
    <div slStack [gap]="5">
      <div [files]="disabledFiles" disabled label="Disabled" multiple slUpload></div>

      <div [files]="readOnlyFiles" label="Read-only" multiple readOnly slUpload></div>

      <div invalid label="Invalid and required" required slUpload></div>
    </div>
  `,
})
export class UploadStatesExample {
  readonly disabledFiles: UploadFile[] = [claimFile('purchase-order-4417.pdf', 248_000, 'pdf')];
  readonly readOnlyFiles: UploadFile[] = [
    claimFile('purchase-order-4417.pdf', 248_000, 'pdf'),
    claimFile('supplier-invoice-8812.pdf', 312_000, 'pdf'),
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
