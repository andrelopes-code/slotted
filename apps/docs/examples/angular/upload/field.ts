import { Component } from '@angular/core';
import { SlUpload } from '@slotted/angular/upload';
import { SlField, SlFieldDescription, SlFieldError, SlFieldLabel } from '@slotted/angular/field';
import { SlStack } from '@slotted/angular/stack';
import type { FileKind, UploadFile } from '@slotted/core/upload';

@Component({
  selector: 'app-upload-field',
  imports: [SlUpload, SlField, SlFieldDescription, SlFieldError, SlFieldLabel, SlStack],
  template: `
    <div slStack [gap]="5">
      <div slField required>
        <label slFieldLabel>Proof of delivery</label>
        <div [files]="held" [minFiles]="1" slUpload variant="field"></div>
        <span slFieldDescription>The delivery note signed by the receiving clerk.</span>
      </div>

      <div slField invalid required>
        <label slFieldLabel>Customs declaration</label>
        <div [minFiles]="1" slUpload variant="field"></div>
        <span slFieldError>Attach the declaration before the shipment is released.</span>
      </div>
    </div>
  `,
})
export class UploadFieldExample {
  readonly held: UploadFile[] = [claimFile('signed-delivery-note-5120.pdf', 512_000, 'pdf')];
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
