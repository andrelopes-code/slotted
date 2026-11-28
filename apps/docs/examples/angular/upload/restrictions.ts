import { Component, signal } from '@angular/core';
import { SlUpload } from '@slotted/angular/upload';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';
import type { FileKind, UploadFile } from '@slotted/core/upload';

@Component({
  selector: 'app-upload-restrictions',
  imports: [SlUpload, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div
        (reject)="refused.update((count) => count + $event.length)"
        [files]="files"
        [maxFiles]="3"
        [maxSize]="10 * 1024 * 1024"
        [maxTotalSize]="25 * 1024 * 1024"
        [minSize]="1"
        accept="application/pdf,image/*"
        label="Supplier documents"
        multiple
        slUpload
      ></div>

      <p slText size="sm" tone="muted">Refused in this session: {{ refused() }}</p>
    </div>
  `,
})
export class UploadRestrictionsExample {
  readonly files: UploadFile[] = [
    claimFile('inventory-export-full.csv', 52_000_000, 'spreadsheet', 'rejected', 0, 'size'),
  ];
  readonly refused = signal(0);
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
