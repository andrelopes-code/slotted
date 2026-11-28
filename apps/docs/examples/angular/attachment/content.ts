import { Component } from '@angular/core';
import {
  SlAttachment,
  SlAttachmentBody,
  SlAttachmentDetail,
  SlAttachmentFilename,
  SlAttachmentPreview,
  SlAttachmentTrigger,
} from '@slotted/angular/attachment';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-attachment-content',
  imports: [
    SlAttachment,
    SlAttachmentBody,
    SlAttachmentDetail,
    SlAttachmentFilename,
    SlAttachmentPreview,
    SlAttachmentTrigger,
    SlStack,
  ],
  template: `
    <div slStack [gap]="3">
      <div slAttachment [file]="report">
        <span slAttachmentPreview></span>
        <div slAttachmentBody>
          <a slAttachmentTrigger href="#quarterly-report"></a>
          <p slAttachmentDetail></p>
        </div>
      </div>
      <div slAttachment [file]="telematics">
        <div slAttachmentBody>
          <span slAttachmentFilename></span>
          <p slAttachmentDetail>No preview available</p>
        </div>
      </div>
      <div slAttachment [file]="notes">
        <span slAttachmentPreview></span>
        <div slAttachmentBody>
          <a slAttachmentTrigger href="#inspection-notes"></a>
          <p slAttachmentDetail>Added by Priya Nair on 14 March</p>
        </div>
      </div>
    </div>
  `,
})
export class AttachmentContentExample {
  protected readonly report = {
    name: 'quarterly-loss-adjustment-report-consolidated-final-v7-signed.pdf',
    type: 'application/pdf',
    size: 1_820_000,
  };
  protected readonly telematics = { name: 'telematics-export' };
  protected readonly notes = { name: 'inspection-notes.docx', size: 54_000 };
}
