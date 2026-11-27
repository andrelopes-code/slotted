import { Component } from '@angular/core';
import { matchRanges } from '@slotted/core/highlight';
import { SlHighlight, type HighlightRange } from '@slotted/angular/highlight';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const TEXT = 'Supplier terms cover the supplier and its suppliers, including subsuppliers.';

function boundary(text: string, at: number) {
  const around = text.slice(Math.max(0, at - 1), at + 1);

  return at === 0 || at === text.length || /\W/.test(around);
}

function wholeWords(text: string, queries: readonly string[]): HighlightRange[] {
  return matchRanges(text, queries).filter(
    ([start, end]) => boundary(text, start) && boundary(text, end),
  );
}

@Component({
  selector: 'app-highlight-matcher',
  imports: [SlHighlight, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">Default matcher</span>
        <span slHighlight query="supplier" [text]="text"></span>
      </div>
      <div slStack [gap]="1">
        <span slText size="sm" tone="muted">Whole words only</span>
        <span slHighlight query="supplier" [matcher]="wholeWords" [text]="text"></span>
      </div>
    </div>
  `,
})
export class HighlightMatcher {
  protected readonly text = TEXT;
  protected readonly wholeWords = wholeWords;
}
