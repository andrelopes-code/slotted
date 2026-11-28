import { Component } from '@angular/core';
import { SlUpload } from '@slotted/angular/upload';
import { SlStack } from '@slotted/angular/stack';
import type { FileKind, UploadFile } from '@slotted/core/upload';

@Component({
  selector: 'app-upload-variants',
  imports: [SlUpload, SlStack],
  template: `
    <div slStack [gap]="5">
      <div
        [files]="dropzoneFiles"
        label="Supporting documents"
        multiple
        slUpload
        variant="dropzone"
      ></div>

      <div label="Attach a file" slUpload variant="button"></div>

      <div [files]="fieldFiles" label="Proof of delivery" slUpload variant="field"></div>
    </div>
  `,
})
export class UploadVariantsExample {
  readonly dropzoneFiles: UploadFile[] = [claimFile('purchase-order-4417.pdf', 248_000, 'pdf')];
  readonly fieldFiles: UploadFile[] = [claimFile('signed-delivery-note-5120.pdf', 512_000, 'pdf')];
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
