import { Component } from '@angular/core';
import { SlUpload } from '@slotted/angular/upload';
import { SlStack } from '@slotted/angular/stack';
import type { FileKind, UploadFile } from '@slotted/core/upload';

@Component({
  selector: 'app-upload-duplicates',
  imports: [SlUpload, SlStack],
  template: `
    <div slStack [gap]="5">
      <div [files]="held" label="reject (default)" multiple slUpload variant="field"></div>

      <div [files]="held" duplicates="allow" label="allow" multiple slUpload variant="field"></div>

      <div
        [files]="held"
        duplicates="replace"
        label="replace"
        multiple
        slUpload
        variant="field"
      ></div>
    </div>
  `,
})
export class UploadDuplicatesExample {
  readonly held: UploadFile[] = [claimFile('purchase-order-4417.pdf', 248_000, 'pdf')];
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
