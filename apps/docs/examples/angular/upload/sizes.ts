import { Component } from '@angular/core';
import { SlUpload } from '@slotted/angular/upload';
import { SlStack } from '@slotted/angular/stack';
import type { FileKind, UploadFile } from '@slotted/core/upload';

@Component({
  selector: 'app-upload-sizes',
  imports: [SlUpload, SlStack],
  template: `
    <div slStack [gap]="5">
      <div
        [files]="small"
        label="sm: a row in a dense table"
        size="sm"
        slUpload
        variant="field"
      ></div>

      <div [files]="medium" label="md: a form" size="md" slUpload variant="field"></div>

      <div [files]="large" label="lg: a page of its own" size="lg" slUpload variant="field"></div>
    </div>
  `,
})
export class UploadSizesExample {
  readonly small: UploadFile[] = [claimFile('pick-list-0914.csv', 48_000, 'spreadsheet')];
  readonly medium: UploadFile[] = [claimFile('receiving-note-4417.docx', 86_000, 'document')];
  readonly large: UploadFile[] = [claimFile('carrier-contract-2026.pdf', 1_900_000, 'pdf')];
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
