import { Component, signal } from '@angular/core';
import {
  type DescriptionListCopyRequest,
  SlDescriptionList,
  SlDescriptionListDescription,
  SlDescriptionListItem,
  SlDescriptionListTerm,
} from '@slotted/angular/description-list';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-description-list-copy',
  imports: [
    SlDescriptionList,
    SlDescriptionListDescription,
    SlDescriptionListItem,
    SlDescriptionListTerm,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="4">
      <div slDescriptionList variant="ruled">
        <div slDescriptionListItem>
          <dt slDescriptionListTerm>Customer ID</dt>
          <dd slDescriptionListDescription copy (copied)="handleCopy($event)">cus_8f3a29c1d4</dd>
        </div>

        <div slDescriptionListItem>
          <dt slDescriptionListTerm>IBAN</dt>
          <dd
            slDescriptionListDescription
            copy
            copyValue="NL91ABNA0417164300"
            (copied)="handleCopy($event)"
          >
            NL91 ABNA 0417 1643 00
          </dd>
        </div>
      </div>

      <p slText size="sm" tone="muted">{{ result() }}</p>
    </div>
  `,
})
export class DescriptionListCopyExample {
  protected readonly result = signal('Nothing copied yet.');

  protected handleCopy(request: DescriptionListCopyRequest) {
    this.result.set(describe(request));
  }
}

function describe(request: DescriptionListCopyRequest): string {
  if (request.copied) return `Copied ${request.value}`;
  if (request.selected) return `The browser refused the write. ${request.value} is selected.`;
  return 'Nothing was copied.';
}
