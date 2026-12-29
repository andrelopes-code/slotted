import { Component } from '@angular/core';
import { SlFab, SlFabButton, SlFabIcon, SlFabLabel } from '@slotted/angular/fab';
import { SlGrid } from '@slotted/angular/grid';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';

const SIZES = ['sm', 'md', 'lg'] as const;

const PANE = {
  'background-color': 'var(--slotted-surface-sunken)',
  'block-size': '7rem',
  'border-radius': 'var(--slotted-radius-lg)',
  overflow: 'auto',
};

@Component({
  selector: 'app-fab-sizes',
  imports: [SlFab, SlFabButton, SlFabIcon, SlFabLabel, SlGlyph, SlGrid, SlIcon],
  template: `
    <div slGrid minItemWidth="md">
      @for (size of sizes; track size) {
        <div [style]="pane">
          <div slFab position="sticky" [size]="size">
            <button slFabButton>
              <span slFabIcon>
                <span slIcon><svg slGlyph name="plus"></svg></span>
              </span>
              <span slFabLabel>New order</span>
            </button>
          </div>
        </div>
      }
    </div>
  `,
})
export class FabSizes {
  readonly pane = PANE;
  readonly sizes = SIZES;
}
