import { Component, signal } from '@angular/core';
import {
  SlAttachment,
  SlAttachmentActions,
  SlAttachmentBody,
  SlAttachmentDetail,
  SlAttachmentFilename,
  SlAttachmentGroup,
  SlAttachmentPreview,
  SlAttachmentRemove,
} from '@slotted/angular/attachment';
import {
  SlPromptComposer,
  SlPromptComposerAttach,
  SlPromptComposerFooter,
  SlPromptComposerHeader,
  SlPromptComposerInput,
  SlPromptComposerSubmit,
} from '@slotted/angular/prompt-composer';
import type { PromptComposerAttachEvent } from '@slotted/angular/prompt-composer';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

interface Attached {
  name: string;
  size: number;
  type: string;
}

const receipt: Attached = { name: 'delivery-receipt.pdf', type: 'application/pdf', size: 248_000 };

@Component({
  selector: 'app-prompt-composer-attachments',
  imports: [
    SlAttachment,
    SlAttachmentActions,
    SlAttachmentBody,
    SlAttachmentDetail,
    SlAttachmentFilename,
    SlAttachmentGroup,
    SlAttachmentPreview,
    SlAttachmentRemove,
    SlPromptComposer,
    SlPromptComposerAttach,
    SlPromptComposerFooter,
    SlPromptComposerHeader,
    SlPromptComposerInput,
    SlPromptComposerSubmit,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="3">
      <form
        slPromptComposer
        accept="image/*,application/pdf"
        [canSubmit]="files().length > 0 || undefined"
        [maxSize]="5000000"
        (attach)="add($event)"
        (valueSubmit)="files.set([])"
      >
        @if (files().length > 0) {
          <div slPromptComposerHeader>
            <ul slAttachmentGroup aria-label="Attached files" layout="strip" size="sm">
              @for (file of files(); track file.name) {
                <li slAttachment [file]="file" removable (remove)="remove(file)">
                  <span slAttachmentPreview></span>
                  <div slAttachmentBody>
                    <span slAttachmentFilename></span>
                    <p slAttachmentDetail></p>
                  </div>
                  <div slAttachmentActions>
                    <button slAttachmentRemove></button>
                  </div>
                </li>
              }
            </ul>
          </div>
        }

        <textarea
          slPromptComposerInput
          aria-label="Message"
          placeholder="Add a note to the files"
        ></textarea>
        <div slPromptComposerFooter>
          <button slPromptComposerAttach></button>
          <button slPromptComposerSubmit></button>
        </div>
      </form>

      <p slText role="status" size="sm" tone="muted">{{ note() }}</p>
    </div>
  `,
})
export class PromptComposerAttachmentsExample {
  protected readonly files = signal<Attached[]>([receipt]);
  protected readonly note = signal('Images and PDFs up to 5 MB are accepted.');

  protected add({ files, rejected }: PromptComposerAttachEvent) {
    this.files.update((list) => [...list, ...files]);
    this.note.set(
      rejected.length === 0
        ? `${files.length} attached.`
        : `Refused: ${rejected.map((entry) => entry.name).join(', ')}.`,
    );
  }

  protected remove(file: Attached) {
    this.files.update((list) => list.filter((entry) => entry !== file));
  }
}
