import { Component } from '@angular/core';
import {
  SlAttachment,
  SlAttachmentAction,
  SlAttachmentActions,
  SlAttachmentBody,
  SlAttachmentDetail,
  SlAttachmentPreview,
  SlAttachmentTrigger,
} from '@slotted/angular/attachment';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';

@Component({
  selector: 'app-attachment-actions',
  imports: [
    SlAttachment,
    SlAttachmentAction,
    SlAttachmentActions,
    SlAttachmentBody,
    SlAttachmentDetail,
    SlAttachmentPreview,
    SlAttachmentTrigger,
    SlGlyph,
    SlIcon,
  ],
  template: `
    <div slAttachment [file]="claim">
      <span slAttachmentPreview></span>
      <div slAttachmentBody>
        <a slAttachmentTrigger href="#claim-form"></a>
        <p slAttachmentDetail></p>
      </div>
      <div slAttachmentActions>
        <a slAttachmentAction aria-label="Download claim-form.pdf" download href="#claim-form">
          <span slIcon><svg slGlyph name="download"></svg></span>
        </a>
        <button slAttachmentAction aria-label="Copy link to claim-form.pdf">
          <span slIcon><svg slGlyph name="copy"></svg></span>
        </button>
      </div>
    </div>
  `,
})
export class AttachmentActionsExample {
  protected readonly claim = { name: 'claim-form.pdf', type: 'application/pdf', size: 248_000 };
}
