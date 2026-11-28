import { Component } from '@angular/core';
import {
  SlAttachment,
  SlAttachmentAction,
  SlAttachmentActions,
  SlAttachmentBody,
  SlAttachmentDetail,
  SlAttachmentMessage,
  SlAttachmentPreview,
  SlAttachmentProgress,
  SlAttachmentTrigger,
} from '@slotted/angular/attachment';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-attachment-states',
  imports: [
    SlAttachment,
    SlAttachmentAction,
    SlAttachmentActions,
    SlAttachmentBody,
    SlAttachmentDetail,
    SlAttachmentMessage,
    SlAttachmentPreview,
    SlAttachmentProgress,
    SlAttachmentTrigger,
    SlGlyph,
    SlIcon,
    SlStack,
  ],
  template: `
    <div slStack [gap]="3">
      <div slAttachment [file]="oversized" invalid>
        <span slAttachmentPreview></span>
        <div slAttachmentBody>
          <a slAttachmentTrigger href="#rear-bumper"></a>
          <p slAttachmentDetail></p>
        </div>
        <p slAttachmentMessage>The file is larger than the 8 MB limit.</p>
      </div>
      <div slAttachment [file]="sending" loading>
        <span slAttachmentPreview></span>
        <div slAttachmentBody>
          <button slAttachmentTrigger></button>
          <p slAttachmentDetail>Uploading · 64%</p>
        </div>
        <div slAttachmentProgress [value]="64"></div>
      </div>
      <div slAttachment [file]="scanning" loading>
        <span slAttachmentPreview></span>
        <div slAttachmentBody>
          <button slAttachmentTrigger></button>
          <p slAttachmentDetail>Scanning for malware</p>
        </div>
        <div slAttachmentProgress></div>
      </div>
      <div slAttachment [file]="archived" disabled>
        <span slAttachmentPreview></span>
        <div slAttachmentBody>
          <a slAttachmentTrigger href="#claim-form-2023"></a>
          <p slAttachmentDetail>Archived</p>
        </div>
        <div slAttachmentActions>
          <button slAttachmentAction aria-label="Copy link to claim-form-2023.pdf">
            <span slIcon><svg slGlyph name="copy"></svg></span>
          </button>
        </div>
      </div>
    </div>
  `,
})
export class AttachmentStatesExample {
  protected readonly oversized = { name: 'rear-bumper.jpg', type: 'image/jpeg', size: 9_400_000 };
  protected readonly sending = { name: 'repair-estimate.xlsx', size: 86_000 };
  protected readonly scanning = { name: 'dashcam-clip.mp4', type: 'video/mp4', size: 48_200_000 };
  protected readonly archived = {
    name: 'claim-form-2023.pdf',
    type: 'application/pdf',
    size: 231_000,
  };
}
