import { Component } from '@angular/core';
import { SlContainer } from '@slotted/angular/container';
import { SlFab, SlFabBackToTop, SlFabButton, SlFabIcon, SlFabLabel } from '@slotted/angular/fab';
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

const EVENTS = ['Packed in Reno', 'Left the dock', 'Delivered', 'Payment received'];

const HISTORY = Array.from({ length: 60 }, (_, index) => ({
  id: `NW-${21210 - index * 13}`,
  event: EVENTS[index % EVENTS.length],
  when: index < 8 ? `${index + 1} h ago` : `${Math.ceil(index / 8) + 1} days ago`,
}));

@Component({
  selector: 'app-fab-back-to-top',
  imports: [
    SlContainer,
    SlFab,
    SlFabBackToTop,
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
              <h1 slPageHeaderHeading>History</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <ul slList aria-label="History" fill="inset" inset variant="ruled">
          @for (entry of history; track entry.id) {
            <li slListItem>
              <div slListItemContent>
                <div slListItemBody>
                  <span slListItemLabel>{{ entry.id }}</span>
                  <span slListItemDescription>{{ entry.event }}</span>
                </div>
                <div slListItemEnd>{{ entry.when }}</div>
              </div>
            </li>
          }
        </ul>
      </div>

      <div slFab>
        <button slFabBackToTop></button>
        <button slFabButton>
          <span slFabIcon>
            <span slIcon><svg slGlyph name="download"></svg></span>
          </span>
          <span slFabLabel>Export</span>
        </button>
      </div>
    </div>
  `,
})
export class FabBackToTopExample {
  readonly history = HISTORY;
}
