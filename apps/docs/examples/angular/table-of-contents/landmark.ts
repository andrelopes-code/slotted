import { Component } from '@angular/core';
import { SlTableOfContents } from '@slotted/angular/table-of-contents';

@Component({
  selector: 'app-table-of-contents-landmark',
  imports: [SlTableOfContents],
  template: `
    <nav aria-label="Returns policy">
      <div
        slTableOfContents
        value="lm-process"
        [items]="items"
        label="In this policy"
        [landmark]="false"
      ></div>
    </nav>
  `,
})
export class TableOfContentsLandmark {
  protected readonly items = [
    { id: 'lm-eligibility', label: 'Eligibility' },
    { id: 'lm-process', label: 'Return process' },
    { id: 'lm-refunds', label: 'Refunds' },
  ];
}
