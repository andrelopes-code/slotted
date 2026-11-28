import { Component } from '@angular/core';
import {
  provideAttachmentDefaults,
  SlAttachment,
  SlAttachmentBody,
  SlAttachmentDetail,
  SlAttachmentGroup,
  SlAttachmentPreview,
  SlAttachmentTrigger,
} from '@slotted/angular/attachment';

@Component({
  selector: 'app-attachment-defaults',
  imports: [
    SlAttachment,
    SlAttachmentBody,
    SlAttachmentDetail,
    SlAttachmentGroup,
    SlAttachmentPreview,
    SlAttachmentTrigger,
  ],
  providers: [provideAttachmentDefaults({ layout: 'grid', orientation: 'vertical', size: 'sm' })],
  template: `
    <ul slAttachmentGroup aria-label="Photos and documents of claim 4821">
      @for (file of files; track file.name) {
        <li slAttachment [file]="file">
          <span slAttachmentPreview [src]="file.thumbnail"></span>
          <div slAttachmentBody>
            <a slAttachmentTrigger href="#files"></a>
            <p slAttachmentDetail></p>
          </div>
        </li>
      }
    </ul>
  `,
})
export class AttachmentDefaultsExample {
  protected readonly files = [
    {
      name: 'rear-bumper.jpg',
      type: 'image/jpeg',
      size: 2_480_000,
      thumbnail:
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%230f766e'/%3E%3C/svg%3E",
    },
    {
      name: 'front-quarter.jpg',
      type: 'image/jpeg',
      size: 2_130_000,
      thumbnail:
        "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%231e3a8a'/%3E%3C/svg%3E",
    },
    { name: 'claim-form.pdf', type: 'application/pdf', size: 248_000, thumbnail: undefined },
  ];
}
