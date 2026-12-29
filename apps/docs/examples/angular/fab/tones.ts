import { Component } from '@angular/core';
import { SlFab, SlFabButton, SlFabIcon, SlFabLabel } from '@slotted/angular/fab';
import { SlGrid } from '@slotted/angular/grid';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';

const TONES = ['accent', 'secondary', 'surface'] as const;

const PANE = {
  'background-color': 'var(--slotted-surface-sunken)',
  'block-size': '7rem',
  'border-radius': 'var(--slotted-radius-lg)',
  overflow: 'auto',
};

@Component({
  selector: 'app-fab-tones',
  imports: [SlFab, SlFabButton, SlFabIcon, SlFabLabel, SlGlyph, SlGrid, SlIcon],
  template: `
    <div slGrid minItemWidth="md">
      @for (tone of tones; track tone) {
        <div [style]="pane">
          <div slFab position="sticky" [tone]="tone">
            <button slFabButton>
              <span slFabIcon>
                <span slIcon><svg slGlyph name="pencil"></svg></span>
              </span>
              <span slFabLabel>Compose</span>
            </button>
          </div>
        </div>
      }
    </div>
  `,
})
export class FabTones {
  readonly pane = PANE;
  readonly tones = TONES;
}
