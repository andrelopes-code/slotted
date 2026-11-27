import { Component } from '@angular/core';
import { SlHighlight } from '@slotted/angular/highlight';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-highlight-occurrences',
  imports: [SlHighlight, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      @for (occurrences of modes; track occurrences) {
        <div slInline justify="between">
          <span slHighlight query="an" text="Ana Banana Santana" [occurrences]="occurrences"></span>
          <span slText size="sm" tone="muted">{{ occurrences }}</span>
        </div>
      }
    </div>
  `,
})
export class HighlightOccurrences {
  protected readonly modes = ['all', 'first'] as const;
}
