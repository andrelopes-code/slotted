import { Component } from '@angular/core';
import { SlCodeBlock } from '@slotted/angular/code-block';

const SOURCE = `const order = await orders.get('SO-1187');
const total = order.lines.reduce((sum, line) => sum + line.price, 0);
await invoices.create({ order: order.id, total });
await carriers.book(order.id, 'atlas-freight');
await notify(order.customer);
console.log(order.legacyStatus);`;

@Component({
  selector: 'app-code-block-marks',
  imports: [SlCodeBlock],
  template: `
    <div
      slCodeBlock
      [code]="source"
      language="ts"
      lineNumbers
      [marks]="marks"
      title="close-order.ts"
    ></div>
  `,
})
export class CodeBlockMarks {
  protected readonly source = SOURCE;
  protected readonly marks = { highlight: '1-2', warning: [4], error: '6' };
}
