import { Component } from '@angular/core';
import { SlCodeBlock } from '@slotted/angular/code-block';

const SOURCE = `export async function ship(parcel: Parcel) {
  const rate = carrier.rate(parcel);
  const label = carrier.label(parcel, rate);
  const rate = await carrier.quote(parcel);
  const label = await carrier.label(parcel, rate);
  await tracking.open(label.trackingNumber);
  return label;
}`;

@Component({
  selector: 'app-code-block-diff',
  imports: [SlCodeBlock],
  template: `
    <div
      slCodeBlock
      [code]="source"
      language="ts"
      lineNumbers
      [marks]="marks"
      [start]="41"
      title="ship.ts"
    ></div>
  `,
})
export class CodeBlockDiff {
  protected readonly source = SOURCE;
  protected readonly marks = { add: '4-6', remove: '2-3' };
}
