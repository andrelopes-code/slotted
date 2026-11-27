import { Component } from '@angular/core';
import { SlProse } from '@slotted/angular/prose';
import { SlStack } from '@slotted/angular/stack';

@Component({
  selector: 'app-prose-sizes',
  imports: [SlProse, SlStack],
  template: `
    <div slStack [gap]="6">
      @for (size of sizes; track size) {
        <div slProse [size]="size">
          <h3>Reorder point, size {{ size }}</h3>
          <p>A product is reordered when its stock falls to the point set for its warehouse.</p>
        </div>
      }
    </div>
  `,
})
export class ProseSizes {
  protected readonly sizes = ['md', 'lg', 'xl'] as const;
}
