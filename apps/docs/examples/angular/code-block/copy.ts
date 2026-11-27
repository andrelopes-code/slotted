import { Component, signal } from '@angular/core';
import { SlCodeBlock } from '@slotted/angular/code-block';
import type { CodeBlockCopyRequest } from '@slotted/angular/code-block';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const SOURCE = `const retries = 3;
const retries = 5;
const timeoutMs = 4000;`;

@Component({
  selector: 'app-code-block-copy',
  imports: [SlCodeBlock, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <p slText size="sm" tone="muted">Default: the removed line stays out of the copy.</p>
      <div
        slCodeBlock
        [code]="source"
        language="ts"
        [marks]="marks"
        (copyRequest)="report($event)"
        title="retry.ts"
      ></div>

      <p slText size="sm" tone="muted">copyRemoved: the removed line is copied.</p>
      <div
        slCodeBlock
        [code]="source"
        copyRemoved
        language="ts"
        [marks]="marks"
        (copyRequest)="report($event)"
        title="retry.ts"
      ></div>

      <p slText size="sm" tone="muted">copy=false: no control.</p>
      <div slCodeBlock [code]="source" [copy]="false" language="ts" title="retry.ts"></div>

      <p slText size="sm">{{ message() }}</p>
    </div>
  `,
})
export class CodeBlockCopy {
  protected readonly source = SOURCE;
  protected readonly marks = { add: '2', remove: '1' };
  protected readonly message = signal('Nothing copied yet.');

  protected report(request: CodeBlockCopyRequest) {
    this.message.set(
      request.copied
        ? `Copied ${request.value.length} characters.`
        : 'The platform refused the copy.',
    );
  }
}
