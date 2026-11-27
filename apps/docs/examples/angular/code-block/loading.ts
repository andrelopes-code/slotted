import { Component } from '@angular/core';
import { SlCodeBlock } from '@slotted/angular/code-block';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-code-block-loading',
  imports: [SlCodeBlock, SlStack],
  template: `
    <div slStack [gap]="4">
      <div slCodeBlock code="" language="text" loading title="inventory-sync.log"></div>
      <div slCodeBlock code="" language="text" lineNumbers title="exceptions.log"></div>
    </div>
  `,
})
export class CodeBlockLoading {}
