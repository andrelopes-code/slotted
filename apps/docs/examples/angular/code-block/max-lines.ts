import { Component } from '@angular/core';
import { SlCodeBlock } from '@slotted/angular/code-block';

const LOG = Array.from({ length: 24 }, (_, index) => {
  const zone = ['zone A', 'zone B', 'zone C'][index % 3];

  return `06:${String(index * 2).padStart(2, '0')}  picked  SO-${1180 + index}  ${zone}`;
}).join('\n');

@Component({
  selector: 'app-code-block-max-lines',
  imports: [SlCodeBlock],
  template: `
    <div
      slCodeBlock
      [code]="log"
      language="text"
      lineNumbers
      [maxLines]="10"
      title="picking.log"
    ></div>
  `,
})
export class CodeBlockMaxLines {
  protected readonly log = LOG;
}
