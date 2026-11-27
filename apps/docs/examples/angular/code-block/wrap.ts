import { Component, signal } from '@angular/core';
import { SlCodeBlock } from '@slotted/angular/code-block';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const SOURCE = `curl --request POST --header "Authorization: Bearer $NORTHWIND_TOKEN" --header "Content-Type: application/json" --data '{"sku":"OAK-90","warehouse":"reno","quantity":120}' https://api.northwind.example/v1/stock-adjustments`;

@Component({
  selector: 'app-code-block-wrap',
  imports: [SlCodeBlock, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div
        slCodeBlock
        [code]="source"
        language="sh"
        [(wrap)]="wrap"
        (wrapChangeRequest)="reason.set($event.reason)"
        title="adjust-stock.sh"
      ></div>
      <p slText size="sm" tone="muted">
        Wrap: {{ wrap() ? 'on' : 'off' }}. Last change: {{ reason() }}.
      </p>
    </div>
  `,
})
export class CodeBlockWrap {
  protected readonly source = SOURCE;
  protected readonly wrap = signal<boolean | undefined>(false);
  protected readonly reason = signal('none');
}
