import { Component } from '@angular/core';
import { SlFab, SlFabButton, SlFabIcon, SlFabLabel } from '@slotted/angular/fab';
import { SlGrid } from '@slotted/angular/grid';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';

const SHAPES = ['full', 'rounded'] as const;

const PANE = {
  'background-color': 'var(--slotted-surface-sunken)',
  'block-size': '7rem',
  'border-radius': 'var(--slotted-radius-lg)',
  overflow: 'auto',
};

@Component({
  selector: 'app-fab-shapes',
  imports: [SlFab, SlFabButton, SlFabIcon, SlFabLabel, SlGlyph, SlGrid, SlIcon],
  template: `
    <div slGrid minItemWidth="md">
      @for (shape of shapes; track shape) {
        <div [style]="pane">
          <div slFab position="sticky" [shape]="shape">
            <button slFabButton>
              <span slFabIcon>
                <span slIcon><svg slGlyph name="plus"></svg></span>
              </span>
              <span slFabLabel>New order</span>
            </button>
          </div>
          <div slFab placement="bottom-start" position="sticky" [extended]="false" [shape]="shape">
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
export class FabShapes {
  readonly pane = PANE;
  readonly shapes = SHAPES;
}
