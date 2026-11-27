import { Component } from '@angular/core';
import { SlHighlight } from '@slotted/angular/highlight';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-highlight-multiple',
  imports: [SlHighlight, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      @for (row of rows; track row.text) {
        <div slInline justify="between">
          <span slHighlight [query]="row.query" [text]="row.text"></span>
          <span slText size="sm" tone="muted">{{ row.query.join(' + ') }}</span>
        </div>
      }
    </div>
  `,
})
export class HighlightMultiple {
  protected readonly rows = [
    { text: 'Banana Brazil Foods', query: ['an', 'na'] },
    { text: 'Invoice no. 2026-0441', query: ['invoice', '0441'] },
  ];
}
