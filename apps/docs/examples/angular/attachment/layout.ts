import { Component } from '@angular/core';
import {
  SlAttachment,
  SlAttachmentBody,
  SlAttachmentDetail,
  SlAttachmentGroup,
  SlAttachmentPreview,
  SlAttachmentTrigger,
} from '@slotted/angular/attachment';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-attachment-layout',
  imports: [
    SlAttachment,
    SlAttachmentBody,
    SlAttachmentDetail,
    SlAttachmentGroup,
    SlAttachmentPreview,
    SlAttachmentTrigger,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="6">
      @for (item of layouts; track item.layout) {
        <div slStack [gap]="2">
          <p slText size="sm" tone="muted">{{ item.label }}</p>
          <ul slAttachmentGroup [attr.aria-label]="item.label" [layout]="item.layout" size="sm">
            @for (file of files; track file.name) {
              <li slAttachment [file]="file">
                <span slAttachmentPreview></span>
                <div slAttachmentBody>
                  <a slAttachmentTrigger href="#files"></a>
                  <p slAttachmentDetail></p>
                </div>
              </li>
            }
          </ul>
        </div>
      }
    </div>
  `,
})
export class AttachmentLayoutExample {
  protected readonly files = [
    { name: 'claim-form.pdf', type: 'application/pdf', size: 248_000 },
    { name: 'repair-estimate.xlsx', size: 86_000 },
    { name: 'rear-bumper.jpg', type: 'image/jpeg', size: 2_480_000 },
    { name: 'inspection-notes.docx', size: 54_000 },
    { name: 'tow-invoice.pdf', type: 'application/pdf', size: 131_000 },
  ];

  protected readonly layouts = [
    { layout: 'list', label: 'Files as a list' },
    { layout: 'grid', label: 'Files as a grid' },
    { layout: 'strip', label: 'Files as a strip' },
  ] as const;
}
