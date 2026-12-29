import { Component, signal } from '@angular/core';
import { SlContainer } from '@slotted/angular/container';
import {
  SlFab,
  SlFabAction,
  SlFabActions,
  SlFabButton,
  SlFabIcon,
  SlFabLabel,
} from '@slotted/angular/fab';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import type { GlyphName } from '@slotted/angular/icon';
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

const KINDS: { label: string; glyph: GlyphName }[] = [
  { label: 'Import file', glyph: 'upload' },
  { label: 'Reminder', glyph: 'bell' },
  { label: 'Invoice', glyph: 'file-text' },
  { label: 'Order', glyph: 'inbox' },
];
const EVENTS = ['Packed in Reno', 'Left the dock', 'Delivered', 'Payment received'];

const ACTIVITY = Array.from({ length: 24 }, (_, index) => ({
  id: 24 - index,
  title: `NW-${20418 + index * 13}`,
  event: EVENTS[index % EVENTS.length],
  when: `${2 + index * 6} min ago`,
}));

@Component({
  selector: 'app-fab-actions',
  imports: [
    SlContainer,
    SlFab,
    SlFabAction,
    SlFabActions,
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
              <h1 slPageHeaderHeading>Today</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <ul slList aria-label="Activity" fill="inset" inset variant="ruled">
          @for (entry of activity(); track entry.id) {
            <li slListItem>
              <div slListItemContent>
                <div slListItemBody>
                  <span slListItemLabel>{{ entry.title }}</span>
                  <span slListItemDescription>{{ entry.event }}</span>
                </div>
                <div slListItemEnd>{{ entry.when }}</div>
              </div>
            </li>
          }
        </ul>
      </div>

      <div slFab>
        <button slFabButton>
          <span slFabIcon>
            <span slIcon><svg slGlyph name="plus"></svg></span>
          </span>
          <span slFabLabel>Create</span>
        </button>

        <div slFabActions scrim>
          @for (kind of kinds; track kind.label) {
            <button slFabAction (click)="create(kind.label)">
              <span slFabIcon>
                <span slIcon><svg slGlyph [name]="kind.glyph"></svg></span>
              </span>
              <span slFabLabel>{{ kind.label }}</span>
            </button>
          }
        </div>
      </div>
    </div>
  `,
})
export class FabActionsExample {
  readonly kinds = KINDS;
  readonly activity = signal(ACTIVITY);

  create(title: string) {
    this.activity.update((activity) => [
      { id: activity.length + 1, title, event: 'Draft created', when: 'now' },
      ...activity,
    ]);
  }
}
