import { Component } from '@angular/core';
import {
  SlAttachment,
  SlAttachmentBody,
  SlAttachmentDetail,
  SlAttachmentPreview,
  SlAttachmentTrigger,
} from '@slotted/angular/attachment';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-attachment-sizes',
  imports: [
    SlAttachment,
    SlAttachmentBody,
    SlAttachmentDetail,
    SlAttachmentPreview,
    SlAttachmentTrigger,
    SlStack,
  ],
  template: `
    <div slStack [gap]="3">
      <div slAttachment [file]="small" size="sm">
        <span slAttachmentPreview></span>
        <div slAttachmentBody>
          <a slAttachmentTrigger href="#delivery-note-4821"></a>
          <p slAttachmentDetail></p>
        </div>
      </div>
      <div slAttachment [file]="medium" size="md">
        <span slAttachmentPreview></span>
        <div slAttachmentBody>
          <a slAttachmentTrigger href="#delivery-note-4822"></a>
          <p slAttachmentDetail></p>
        </div>
      </div>
      <div slAttachment [file]="large" size="lg">
        <span slAttachmentPreview></span>
        <div slAttachmentBody>
          <a slAttachmentTrigger href="#delivery-note-4823"></a>
          <p slAttachmentDetail></p>
        </div>
      </div>
    </div>
  `,
})
export class AttachmentSizesExample {
  protected readonly small = {
    name: 'delivery-note-4821.pdf',
    type: 'application/pdf',
    size: 96_000,
  };
  protected readonly medium = {
    name: 'delivery-note-4822.pdf',
    type: 'application/pdf',
    size: 102_000,
  };
  protected readonly large = {
    name: 'delivery-note-4823.pdf',
    type: 'application/pdf',
    size: 118_000,
  };
}
