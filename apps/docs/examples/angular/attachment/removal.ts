import { Component, signal } from '@angular/core';
import {
  SlAttachment,
  SlAttachmentActions,
  SlAttachmentBody,
  SlAttachmentDetail,
  SlAttachmentGroup,
  SlAttachmentPreview,
  SlAttachmentRemove,
  SlAttachmentTrigger,
} from '@slotted/angular/attachment';
import type { AttachmentRemoveRequest } from '@slotted/angular/attachment';
import { SlButton } from '@slotted/angular/button';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const initial = [
  { name: 'claim-form.pdf', type: 'application/pdf', size: 248_000 },
  { name: 'rear-bumper.jpg', type: 'image/jpeg', size: 2_480_000 },
  { name: 'tow-invoice.pdf', type: 'application/pdf', size: 131_000 },
];

@Component({
  selector: 'app-attachment-removal',
  imports: [
    SlAttachment,
    SlAttachmentActions,
    SlAttachmentBody,
    SlAttachmentDetail,
    SlAttachmentGroup,
    SlAttachmentPreview,
    SlAttachmentRemove,
    SlAttachmentTrigger,
    SlButton,
    SlInline,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="4">
      @if (files().length > 0) {
        <ul slAttachmentGroup aria-label="Attached to this claim" size="sm">
          @for (file of files(); track file.name) {
            <li slAttachment [file]="file" removable (remove)="drop($event)">
              <span slAttachmentPreview></span>
              <div slAttachmentBody>
                <a slAttachmentTrigger href="#files"></a>
                <p slAttachmentDetail></p>
              </div>
              <div slAttachmentActions>
                <button slAttachmentRemove></button>
              </div>
            </li>
          }
        </ul>
      }

      <div slInline [gap]="3">
        <button slButton size="sm" variant="outline" (click)="restore()">Restore files</button>
        <p slText role="status" size="sm" tone="muted">{{ note() }}</p>
      </div>
    </div>
  `,
})
export class AttachmentRemovalExample {
  protected readonly files = signal(initial);
  protected readonly note = signal('No file removed yet.');

  protected drop({ file, reason }: AttachmentRemoveRequest) {
    const by = reason === 'keyboard' ? 'the keyboard' : 'the remove control';

    this.files.update((all) => all.filter((each) => each.name !== file.name));
    this.note.set(`Removed ${file.name} with ${by}.`);
  }

  protected restore() {
    this.files.set(initial);
    this.note.set('No file removed yet.');
  }
}
