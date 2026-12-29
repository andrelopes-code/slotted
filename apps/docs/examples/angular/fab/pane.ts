import { Component } from '@angular/core';
import { SlFab, SlFabButton, SlFabIcon, SlFabLabel } from '@slotted/angular/fab';
import { SlGrid } from '@slotted/angular/grid';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemDescription,
  SlListItemEnd,
  SlListItemLabel,
} from '@slotted/angular/list-item';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

const NOTES = Array.from({ length: 14 }, (_, index) => ({
  id: index + 1,
  title: ['Dock schedule', 'Cup suppliers', 'Spring line', 'Returns'][index % 4]!,
  note: ['Trucks at 9:00', 'Three quotes', 'Eight photos left', 'Two open cases'][index % 4],
  when: `March ${20 - index}`,
}));

const PANE = {
  'block-size': '26rem',
  border: '1px solid var(--slotted-border-subtle)',
  'border-radius': 'var(--slotted-radius-lg)',
  'box-sizing': 'border-box',
  overflow: 'auto',
  'padding-inline': 'var(--slotted-space-5)',
};

@Component({
  selector: 'app-fab-pane',
  imports: [
    SlFab,
    SlFabButton,
    SlFabIcon,
    SlFabLabel,
    SlGlyph,
    SlGrid,
    SlHeading,
    SlIcon,
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemEnd,
    SlListItemLabel,
    SlStack,
    SlText,
  ],
  template: `
    <div slGrid minItemWidth="md">
      <div [style]="pane">
        <div style="padding-block-end: var(--slotted-fab-clearance)">
          <ul slList aria-label="Notes" fill="inset" inset variant="ruled">
            @for (entry of notes; track entry.id) {
              <li slListItem>
                <div slListItemContent>
                  <div slListItemBody>
                    <span slListItemLabel>{{ entry.title }}</span>
                    <span slListItemDescription>{{ entry.note }}</span>
                  </div>
                  <div slListItemEnd>{{ entry.when }}</div>
                </div>
              </li>
            }
          </ul>
        </div>

        <div slFab position="sticky">
          <button slFabButton>
            <span slFabIcon>
              <span slIcon><svg slGlyph name="pencil"></svg></span>
            </span>
            <span slFabLabel>Write</span>
          </button>
        </div>
      </div>

      <div slStack style="padding-block: var(--slotted-space-6)" [gap]="3" [style]="pane">
        <h2 slHeading size="md">Dock schedule</h2>
        <p slText>Trucks load at 9:00 and at 14:00. The second one takes the pallets for Denver.</p>
      </div>
    </div>
  `,
})
export class FabPane {
  readonly notes = NOTES;
  readonly pane = PANE;
}
