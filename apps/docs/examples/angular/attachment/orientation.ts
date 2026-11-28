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
import { SlInline } from '@slotted/angular/inline';

@Component({
  selector: 'app-attachment-orientation',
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
    SlInline,
  ],
  template: `
    <div slInline [gap]="4">
      <div slAttachment [file]="photo" orientation="vertical">
        <span slAttachmentPreview [src]="thumbnail"></span>
        <div slAttachmentBody>
          <a slAttachmentTrigger href="#rear-bumper"></a>
          <p slAttachmentDetail></p>
        </div>
        <div slAttachmentActions>
          <button slAttachmentAction aria-label="Copy link to rear-bumper.jpg">
            <span slIcon><svg slGlyph name="copy"></svg></span>
          </button>
        </div>
      </div>
      <div slAttachment [file]="report" orientation="vertical">
        <span slAttachmentPreview></span>
        <div slAttachmentBody>
          <a slAttachmentTrigger href="#inspection-report"></a>
          <p slAttachmentDetail></p>
        </div>
      </div>
    </div>
  `,
})
export class AttachmentOrientationExample {
  protected readonly photo = { name: 'rear-bumper.jpg', type: 'image/jpeg', size: 2_480_000 };
  protected readonly report = {
    name: 'inspection-report.pdf',
    type: 'application/pdf',
    size: 412_000,
  };
  protected readonly thumbnail =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%230f766e'/%3E%3C/svg%3E";
}
