import { Component } from '@angular/core';
import {
  provideFabDefaults,
  SlFab,
  SlFabButton,
  SlFabIcon,
  SlFabLabel,
} from '@slotted/angular/fab';
import { SlGrid } from '@slotted/angular/grid';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';

const PANE = {
  'background-color': 'var(--slotted-surface-sunken)',
  'block-size': '7rem',
  'border-radius': 'var(--slotted-radius-lg)',
  overflow: 'auto',
};

@Component({
  selector: 'app-fab-defaults',
  imports: [SlFab, SlFabButton, SlFabIcon, SlFabLabel, SlGlyph, SlGrid, SlIcon],
  providers: [provideFabDefaults({ position: 'sticky', shape: 'rounded', tone: 'surface' })],
  template: `
    <div slGrid minItemWidth="md">
      <div [style]="pane">
        <div slFab>
          <button slFabButton>
            <span slFabIcon>
              <span slIcon><svg slGlyph name="plus"></svg></span>
            </span>
            <span slFabLabel>New order</span>
          </button>
        </div>
      </div>
      <div [style]="pane">
        <div slFab tone="accent">
          <button slFabButton>
            <span slFabIcon>
              <span slIcon><svg slGlyph name="pencil"></svg></span>
            </span>
            <span slFabLabel>Compose</span>
          </button>
        </div>
      </div>
    </div>
  `,
})
export class FabDefaultsExample {
  readonly pane = PANE;
}
