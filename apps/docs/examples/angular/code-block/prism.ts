import { Component } from '@angular/core';
import { fromPrismTokens } from '@slotted/core/code';
import type { PrismTokenLike } from '@slotted/core/code';
import { SlCodeBlock } from '@slotted/angular/code-block';

const SOURCE = `// Share of order lines picked on time.
const onTime = isPicked(lines, 98);
const status = onTime ? 'met' : 'missed';`;

const STREAM: readonly (PrismTokenLike | string)[] = [
  { type: 'comment', content: '// Share of order lines picked on time.' },
  '\n',
  { type: 'keyword', content: 'const' },
  ' onTime ',
  { type: 'operator', content: '=' },
  ' ',
  { type: 'function', content: 'isPicked' },
  { type: 'punctuation', content: '(' },
  'lines',
  { type: 'punctuation', content: ',' },
  ' ',
  { type: 'number', content: '98' },
  { type: 'punctuation', content: ')' },
  { type: 'punctuation', content: ';' },
  '\n',
  { type: 'keyword', content: 'const' },
  ' status ',
  { type: 'operator', content: '=' },
  ' onTime ',
  { type: 'operator', content: '?' },
  ' ',
  { type: 'string', content: "'met'" },
  ' ',
  { type: 'operator', content: ':' },
  ' ',
  { type: 'string', content: "'missed'" },
  { type: 'punctuation', content: ';' },
];

@Component({
  selector: 'app-code-block-prism',
  imports: [SlCodeBlock],
  template: `<div
    slCodeBlock
    [code]="source"
    language="ts"
    title="pick-rate.ts"
    [tokens]="tokens"
  ></div>`,
})
export class CodeBlockPrism {
  protected readonly source = SOURCE;
  protected readonly tokens = fromPrismTokens(STREAM);
}
