import { Component, signal } from '@angular/core';
import { SlCodeBlock } from '@slotted/angular/code-block';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

const SOURCE = `export const carriers = [
  { id: 'atlas-freight', mode: 'ltl', cutoff: '16:00' },
  { id: 'harbor-parcel', mode: 'parcel', cutoff: '17:30' },
  { id: 'summit-express', mode: 'air', cutoff: '14:15' },
  { id: 'ridge-lines', mode: 'ltl', cutoff: '15:45' },
  { id: 'cascade-post', mode: 'parcel', cutoff: '18:00' },
  { id: 'delta-cargo', mode: 'ocean', cutoff: '12:00' },
  { id: 'prairie-haul', mode: 'ltl', cutoff: '16:30' },
  { id: 'coastal-ship', mode: 'ocean', cutoff: '11:00' },
];`;

@Component({
  selector: 'app-code-block-collapse',
  imports: [SlCodeBlock, SlStack, SlText],
  template: `
    <div slStack [gap]="3">
      <div
        slCodeBlock
        [code]="source"
        [collapseAfter]="6"
        language="ts"
        [(revealed)]="revealed"
        (revealedChangeRequest)="reason.set($event.reason)"
        title="carriers.ts"
      ></div>
      <p slText size="sm" tone="muted">
        Revealed: {{ revealed() ? 'yes' : 'no' }}. Last change: {{ reason() }}.
      </p>
    </div>
  `,
})
export class CodeBlockCollapse {
  protected readonly source = SOURCE;
  protected readonly revealed = signal<boolean | undefined>(false);
  protected readonly reason = signal('none');
}
