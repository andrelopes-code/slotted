import { Component, computed, signal } from '@angular/core';
import {
  SlAttachment,
  SlAttachmentBody,
  SlAttachmentDetail,
  SlAttachmentPreview,
  SlAttachmentTrigger,
} from '@slotted/angular/attachment';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-attachment-trigger',
  imports: [
    SlAttachment,
    SlAttachmentBody,
    SlAttachmentDetail,
    SlAttachmentPreview,
    SlAttachmentTrigger,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="3">
      <div slAttachment [file]="claim">
        <span slAttachmentPreview></span>
        <div slAttachmentBody>
          <a slAttachmentTrigger download href="#claim-form"></a>
          <p slAttachmentDetail></p>
        </div>
      </div>
      <div slAttachment [file]="photo">
        <span slAttachmentPreview [src]="thumbnail"></span>
        <div slAttachmentBody>
          <button slAttachmentTrigger (click)="open()"></button>
          <p slAttachmentDetail></p>
        </div>
      </div>
      <p slText role="status" size="sm" tone="muted">{{ status() }}</p>
    </div>
  `,
})
export class AttachmentTriggerExample {
  protected readonly claim = { name: 'claim-form.pdf', type: 'application/pdf', size: 248_000 };
  protected readonly photo = { name: 'rear-bumper.jpg', type: 'image/jpeg', size: 2_480_000 };
  protected readonly thumbnail =
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' fill='%230f766e'/%3E%3C/svg%3E";

  protected readonly opened = signal<string | null>(null);
  protected readonly status = computed(() => {
    const opened = this.opened();

    return opened === null ? 'No viewer open.' : `Viewer open on ${opened}.`;
  });

  protected open() {
    this.opened.set(this.photo.name);
  }
}
