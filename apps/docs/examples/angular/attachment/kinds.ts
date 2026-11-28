import { Component } from '@angular/core';
import {
  SlAttachment,
  SlAttachmentBody,
  SlAttachmentDetail,
  SlAttachmentFilename,
  SlAttachmentGroup,
  SlAttachmentPreview,
} from '@slotted/angular/attachment';

@Component({
  selector: 'app-attachment-kinds',
  imports: [
    SlAttachment,
    SlAttachmentBody,
    SlAttachmentDetail,
    SlAttachmentFilename,
    SlAttachmentGroup,
    SlAttachmentPreview,
  ],
  template: `
    <ul slAttachmentGroup aria-label="One file of each kind" layout="grid" size="sm">
      @for (file of files; track file.name) {
        <li slAttachment [file]="file">
          <span slAttachmentPreview></span>
          <div slAttachmentBody>
            <span slAttachmentFilename></span>
            <p slAttachmentDetail>{{ file.kind }}</p>
          </div>
        </li>
      }
    </ul>
  `,
})
export class AttachmentKindsExample {
  protected readonly files = [
    { name: 'claim-form.pdf', kind: 'pdf' },
    { name: 'incident-report.docx', kind: 'document' },
    { name: 'repair-estimate.xlsx', kind: 'spreadsheet' },
    { name: 'quarterly-review.pptx', kind: 'presentation' },
    { name: 'rear-bumper.jpg', kind: 'image' },
    { name: 'dashcam-clip.mp4', kind: 'video' },
    { name: 'driver-statement.mp3', kind: 'audio' },
    { name: 'photo-batch.zip', kind: 'archive' },
    { name: 'telematics-export', kind: 'other' },
  ];
}
