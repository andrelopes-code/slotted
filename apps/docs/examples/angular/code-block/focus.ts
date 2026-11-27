import { Component } from '@angular/core';
import { SlCodeBlock } from '@slotted/angular/code-block';

const SOURCE = `{
  "order": "SO-1187",
  "customer": "Harbor & Pine",
  "terms": "Net 30",
  "total": 1240,
  "currency": "USD"
}`;

@Component({
  selector: 'app-code-block-focus',
  imports: [SlCodeBlock],
  template: `<div
    slCodeBlock
    [code]="source"
    language="json"
    [marks]="marks"
    title="order.json"
  ></div>`,
})
export class CodeBlockFocus {
  protected readonly source = SOURCE;
  protected readonly marks = { focus: '3-5' };
}
