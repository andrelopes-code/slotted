import { Component } from '@angular/core';
import { SlHighlight } from '@slotted/angular/highlight';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-highlight-content',
  imports: [SlHighlight, SlStack, SlText],
  template: `
    <div slStack [gap]="4">
      @for (row of rows; track row.label) {
        <div slStack [gap]="1">
          <span slText size="sm" tone="muted">{{ row.label }}</span>
          <span slHighlight [query]="row.query" [text]="row.text"></span>
        </div>
      }
    </div>
  `,
})
export class HighlightContent {
  protected readonly rows = [
    {
      label: 'A run that wraps',
      text: 'Consolidated annual sales report for the northern distribution region',
      query: 'annual sales report for the northern',
    },
    { label: 'Right to left', text: 'شركة النور للتجارة', query: 'النور' },
    { label: 'Decomposed accents', text: 'Crème Brulée Desserts', query: 'e' },
  ];
}
