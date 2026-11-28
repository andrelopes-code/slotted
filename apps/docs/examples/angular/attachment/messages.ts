import { Component, signal } from '@angular/core';
import {
  SlAttachment,
  SlAttachmentActions,
  SlAttachmentBody,
  SlAttachmentDetail,
  SlAttachmentPreview,
  SlAttachmentRemove,
  SlAttachmentTrigger,
} from '@slotted/angular/attachment';
import { SlButton } from '@slotted/angular/button';

@Component({
  selector: 'app-attachment-messages',
  imports: [
    SlAttachment,
    SlAttachmentActions,
    SlAttachmentBody,
    SlAttachmentDetail,
    SlAttachmentPreview,
    SlAttachmentRemove,
    SlAttachmentTrigger,
    SlButton,
  ],
  template: `
    @if (kept()) {
      <div
        slAttachment
        [file]="log"
        [messages]="messages"
        removable
        orientation="vertical"
        (remove)="discard()"
      >
        <span slAttachmentPreview></span>
        <div slAttachmentBody>
          <a slAttachmentTrigger href="#telematics-export"></a>
          <p slAttachmentDetail></p>
        </div>
        <div slAttachmentActions>
          <button slAttachmentRemove></button>
        </div>
      </div>
    } @else {
      <button slButton size="sm" variant="outline" (click)="restore()">
        Restore telematics-export
      </button>
    }
  `,
})
export class AttachmentMessagesExample {
  protected readonly log = { name: 'telematics-export', size: 3_900_000 };
  protected readonly messages = { noExtension: 'LOG', remove: 'Discard {name}' };
  protected readonly kept = signal(true);

  protected discard() {
    this.kept.set(false);
  }

  protected restore() {
    this.kept.set(true);
  }
}
