import { Component } from '@angular/core';
import { SlHighlight } from '@slotted/angular/highlight';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-highlight-sensitivity',
  imports: [SlHighlight, SlInline, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      @for (sensitivity of sensitivities; track sensitivity) {
        <div slInline justify="between">
          <span
            slHighlight
            query="cafe"
            text="Cafe Café CAFÉ cafe cafè"
            [sensitivity]="sensitivity"
          ></span>
          <span slText size="sm" tone="muted">{{ sensitivity }}</span>
        </div>
      }
    </div>
  `,
})
export class HighlightSensitivity {
  protected readonly sensitivities = ['base', 'accent', 'case', 'variant'] as const;
}
