import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlContainer } from '@slotted/angular/container';
import { SlFab, SlFabButton, SlFabIcon, SlFabLabel } from '@slotted/angular/fab';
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
  SlPageHeaderActions,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';

const DRAFTS = [
  { id: 'D-118', title: 'Spring wholesale list', edited: 'Edited today' },
  { id: 'D-117', title: 'Return policy', edited: 'Edited yesterday' },
  { id: 'D-114', title: 'Reno dock schedule', edited: 'Edited March 2' },
  { id: 'D-109', title: 'Supplier onboarding', edited: 'Edited February 27' },
  { id: 'D-101', title: 'Holiday hours', edited: 'Edited February 11' },
];

@Component({
  selector: 'app-fab-visible',
  imports: [
    SlButton,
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
    SlPageHeaderActions,
    SlPageHeaderHeading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
  ],
  template: `
    <div>
      <header slPageHeader material size="lg">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Drafts</h1>
            </div>
            <div slPageHeaderActions>
              <button
                slButton
                size="sm"
                type="button"
                variant="ghost"
                (click)="editing.set(!editing())"
              >
                {{ editing() ? 'Done' : 'Select' }}
              </button>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <ul slList aria-label="Drafts" fill="inset" inset variant="ruled">
          @for (entry of drafts; track entry.id) {
            <li slListItem>
              <div slListItemContent>
                <div slListItemBody>
                  <span slListItemLabel>{{ entry.title }}</span>
                  <span slListItemDescription>{{ entry.edited }}</span>
                </div>
                <div slListItemEnd>{{ entry.id }}</div>
              </div>
            </li>
          }
        </ul>
      </div>

      <div slFab [visible]="!editing()">
        <button slFabButton>
          <span slFabIcon>
            <span slIcon><svg slGlyph name="pencil"></svg></span>
          </span>
          <span slFabLabel>Write</span>
        </button>
      </div>
    </div>
  `,
})
export class FabVisible {
  readonly drafts = DRAFTS;
  readonly editing = signal(false);
}
