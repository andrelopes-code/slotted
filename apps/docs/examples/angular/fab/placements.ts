import { Component } from '@angular/core';
import { SlFab, SlFabButton, SlFabIcon, SlFabLabel } from '@slotted/angular/fab';
import type { FabPlacement } from '@slotted/angular/fab';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';

const PLACEMENTS: FabPlacement[] = [
  'top-start',
  'top-center',
  'top-end',
  'center-start',
  'center-center',
  'center-end',
  'bottom-start',
  'bottom-center',
  'bottom-end',
];

const PANE = {
  'background-color': 'var(--slotted-surface-sunken)',
  'block-size': '22rem',
  'border-radius': 'var(--slotted-radius-lg)',
  overflow: 'auto',
};

@Component({
  selector: 'app-fab-placements',
  imports: [SlFab, SlFabButton, SlFabIcon, SlFabLabel, SlGlyph, SlIcon],
  template: `
    <div [style]="pane">
      @for (placement of placements; track placement) {
        <div slFab position="sticky" tone="surface" [extended]="false" [placement]="placement">
          <button slFabButton>
            <span slFabIcon>
              <span slIcon><svg slGlyph name="plus"></svg></span>
            </span>
            <span slFabLabel>{{ placement }}</span>
          </button>
        </div>
      }
    </div>
  `,
})
export class FabPlacements {
  readonly pane = PANE;
  readonly placements = PLACEMENTS;
}
