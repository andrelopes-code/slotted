import { Component } from '@angular/core';
import { SlFab, SlFabButton, SlFabIcon, SlFabLabel } from '@slotted/angular/fab';
import { SlGrid } from '@slotted/angular/grid';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';

const STATES = [
  { label: 'Rest', disabled: false, loading: false, progress: null },
  { label: 'Loading', disabled: false, loading: true, progress: null },
  { label: 'Uploading', disabled: false, loading: false, progress: 64 },
  { label: 'Disabled', disabled: true, loading: false, progress: null },
];

const PANE = {
  'background-color': 'var(--slotted-surface-sunken)',
  'block-size': '7rem',
  'border-radius': 'var(--slotted-radius-lg)',
  overflow: 'auto',
};

@Component({
  selector: 'app-fab-states',
  imports: [SlFab, SlFabButton, SlFabIcon, SlFabLabel, SlGlyph, SlGrid, SlIcon],
  template: `
    <div slGrid minItemWidth="md">
      @for (state of states; track state.label) {
        <div [style]="pane">
          <div slFab position="sticky">
            <button
              slFabButton
              [disabled]="state.disabled"
              [loading]="state.loading"
              [progress]="state.progress"
            >
              <span slFabIcon>
                <span slIcon><svg slGlyph name="upload"></svg></span>
              </span>
              <span slFabLabel>{{ state.label }}</span>
            </button>
          </div>
          <div slFab placement="bottom-start" position="sticky" [extended]="false">
            <button
              slFabButton
              [disabled]="state.disabled"
              [loading]="state.loading"
              [progress]="state.progress"
            >
              <span slFabIcon>
                <span slIcon><svg slGlyph name="upload"></svg></span>
              </span>
              <span slFabLabel>{{ state.label }}</span>
            </button>
          </div>
        </div>
      }
    </div>
  `,
})
export class FabStates {
  readonly pane = PANE;
  readonly states = STATES;
}
