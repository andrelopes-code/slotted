import { Component, signal } from '@angular/core';
import { SlContainer } from '@slotted/angular/container';
import { SlFab, SlFabButton, SlFabIcon, SlFabLabel } from '@slotted/angular/fab';
import type { FabPlacement } from '@slotted/angular/fab';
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
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';

const STOPS = Array.from({ length: 16 }, (_, index) => ({
  id: index + 1,
  street: `${120 + index * 14} Harbor Street`,
  window: `${8 + (index % 9)}:00 to ${9 + (index % 9)}:00`,
  parcels: `${2 + (index % 4)} parcels`,
}));

@Component({
  selector: 'app-fab-movable',
  imports: [
    SlContainer,
    SlFab,
    SlFabButton,
    SlFabIcon,
    SlFabLabel,
    SlGlyph,
    SlIcon,
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemEnd,
    SlListItemLabel,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
  ],
  template: `
    <div style="padding-block-end: var(--slotted-fab-clearance)">
      <header slPageHeader material size="lg">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Route 12</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <ul slList aria-label="Stops" fill="inset" inset variant="ruled">
          @for (entry of stops; track entry.id) {
            <li slListItem>
              <div slListItemContent>
                <div slListItemBody>
                  <span slListItemLabel>{{ entry.street }}</span>
                  <span slListItemDescription>{{ entry.window }}</span>
                </div>
                <div slListItemEnd>{{ entry.parcels }}</div>
              </div>
            </li>
          }
        </ul>
      </div>

      <div slFab movable [extended]="false" [(placement)]="placement">
        <button slFabButton>
          <span slFabIcon>
            <span slIcon><svg slGlyph name="mic"></svg></span>
          </span>
          <span slFabLabel>Talk to dispatch</span>
        </button>
      </div>
    </div>
  `,
})
export class FabMovable {
  readonly stops = STOPS;
  /** One word to keep: an application stores it with the reader's other choices. */
  readonly placement = signal<FabPlacement | undefined>('bottom-end');
}
