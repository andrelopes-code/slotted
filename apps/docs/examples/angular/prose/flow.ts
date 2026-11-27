import { Component } from '@angular/core';
import { SlProse } from '@slotted/angular/prose';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-prose-flow',
  imports: [SlProse, SlStack],
  template: `
    <div slStack [gap]="8">
      @for (flow of flows; track flow) {
        <div slProse [flow]="flow">
          <h3>Cycle counts, flow {{ flow }}</h3>
          <p>Counts run every night for the fastest-moving locations.</p>
          <ul>
            <li>Zone A is counted on Monday.</li>
            <li>Zone B is counted on Thursday.</li>
          </ul>
          <p>A variance above 2% opens a recount task.</p>
        </div>
      }
    </div>
  `,
})
export class ProseFlowExample {
  protected readonly flows = ['tight', 'normal', 'loose'] as const;
}
