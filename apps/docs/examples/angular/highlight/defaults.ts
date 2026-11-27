import { Component } from '@angular/core';
import { SlHighlight, provideHighlightDefaults } from '@slotted/angular/highlight';
import { SlInline } from '@slotted/angular/inline';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-highlight-defaults',
  imports: [SlHighlight, SlInline, SlStack, SlText],
  providers: [provideHighlightDefaults({ locale: 'sv' })],
  template: `
    <div slStack [gap]="3">
      <div slInline justify="between">
        <span slHighlight query="ar" text="Åre Ärla Arboga"></span>
        <span slText size="sm" tone="muted">provider: sv</span>
      </div>
      <div slInline justify="between">
        <span slHighlight locale="en" query="ar" text="Åre Ärla Arboga"></span>
        <span slText size="sm" tone="muted">locale: en</span>
      </div>
    </div>
  `,
})
export class HighlightDefaultsExample {}
