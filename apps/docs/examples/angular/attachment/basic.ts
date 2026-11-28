import { Component } from '@angular/core';
import {
  SlAttachment,
  SlAttachmentBody,
  SlAttachmentDetail,
  SlAttachmentPreview,
  SlAttachmentTrigger,
} from '@slotted/angular/attachment';

@Component({
  selector: 'app-attachment-basic',
  imports: [
    SlAttachment,
    SlAttachmentBody,
    SlAttachmentDetail,
    SlAttachmentPreview,
    SlAttachmentTrigger,
  ],
  template: `
    <div slAttachment [file]="claim">
      <span slAttachmentPreview></span>
      <div slAttachmentBody>
        <a slAttachmentTrigger href="#claim-form"></a>
        <p slAttachmentDetail></p>
      </div>
    </div>
  `,
})
export class AttachmentBasicExample {
  protected readonly claim = { name: 'claim-form.pdf', type: 'application/pdf', size: 248_000 };
}
