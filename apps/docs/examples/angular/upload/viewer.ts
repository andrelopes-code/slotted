import { Component } from '@angular/core';
import { SlUpload } from '@slotted/angular/upload';
import { SlStack } from '@slotted/angular/stack';
import { fileKind } from '@slotted/core/upload';
import type { UploadFile } from '@slotted/core/upload';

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

@Component({
  selector: 'app-upload-viewer',
  imports: [SlUpload, SlStack],
  template: `
    <div slStack [gap]="5">
      <div [files]="files" label="Name opens the viewer" multiple slUpload variant="field"></div>

      <div
        [files]="files"
        label='view="none": the name is text'
        multiple
        slUpload
        variant="field"
        view="none"
      ></div>
    </div>
  `,
})
export class UploadViewerExample {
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
