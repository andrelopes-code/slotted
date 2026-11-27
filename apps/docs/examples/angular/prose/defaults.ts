import { Component } from '@angular/core';
import { provideProseDefaults, SlProse } from '@slotted/angular/prose';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-prose-defaults',
  imports: [SlProse, SlStack],
  providers: [provideProseDefaults({ flow: 'tight', size: 'md' })],
  template: `
    <div slStack [gap]="6">
      <div slProse>
        <h3>Pick list 4471</h3>
        <p>Regions read their size and flow from the provider.</p>
      </div>
      <div slProse size="xl">
        <h3>Pick list 4472</h3>
        <p>This region states its own size and keeps the flow of the provider.</p>
      </div>
    </div>
  `,
})
export class ProseDefaultsExample {}
