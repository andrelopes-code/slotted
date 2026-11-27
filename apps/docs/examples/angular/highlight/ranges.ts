import { Component } from '@angular/core';
import { SlHighlight, type HighlightRange } from '@slotted/angular/highlight';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-highlight-ranges',
  imports: [SlHighlight, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      @for (row of rows; track row.text) {
        <div slInline justify="between">
          <span slHighlight [ranges]="row.ranges" [text]="row.text"></span>
          <span slText size="sm" tone="muted">{{ label(row.ranges) }}</span>
        </div>
      }
    </div>
  `,
})
export class HighlightRanges {
  protected readonly rows: { text: string; ranges: HighlightRange[] }[] = [
    { text: 'Contractor authorized in 2024', ranges: [[11, 21]] },
    {
      text: '🇧🇷 Brazil Cables',
      ranges: [
        [1, 2],
        [12, 40],
      ],
    },
    {
      text: 'Shipment 4471 delivered',
      ranges: [
        [23, 14],
        [9, 13],
      ],
    },
  ];

  protected label(ranges: HighlightRange[]) {
    return ranges.map(([start, end]) => `${start}–${end}`).join(', ');
  }
}
