import { Component } from '@angular/core';
import { SlHighlight } from '@slotted/angular/highlight';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-highlight-basic',
  imports: [SlHighlight, SlStack],
  template: `
    <div slStack [gap]="2">
      @for (supplier of suppliers; track supplier) {
        <span slHighlight query="berr" [text]="supplier"></span>
      }
    </div>
  `,
})
export class HighlightBasic {
  protected readonly suppliers = [
    'Blueberry Foods',
    'Gooseberry Transport',
    'Cloudberry Logistics',
    'Harbor Pine',
  ];
}
