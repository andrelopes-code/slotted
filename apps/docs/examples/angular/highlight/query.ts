import { Component } from '@angular/core';
import { SlHighlight } from '@slotted/angular/highlight';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-highlight-query',
  imports: [SlHighlight, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      @for (row of rows; track row.text) {
        <div slInline justify="between">
          <span slHighlight [query]="row.query" [text]="row.text"></span>
          <span slText size="sm" tone="muted">
            {{ row.query.trim() === '' ? 'blank' : row.query }}
          </span>
        </div>
      }
    </div>
  `,
})
export class HighlightQuery {
  protected readonly rows = [
    { text: 'Montréal Café Ltd.', query: 'cafe' },
    { text: 'Résumé Services', query: 'RESUME' },
    { text: 'Straße 12 Warehouse', query: 'strasse' },
    { text: 'C++ Consulting a.b', query: 'c++' },
    { text: 'Northwind Freight', query: '   ' },
  ];
}
