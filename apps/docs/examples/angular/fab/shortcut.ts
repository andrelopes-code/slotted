import { Component, computed, signal } from '@angular/core';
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
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';

const MESSAGES = [
  { from: 'Harbor Coffee', subject: 'Can the order leave today?', when: '9:41' },
  { from: 'Pine & Salt', subject: 'Invoice NW-20431', when: '8:12' },
  { from: 'Vale Studio', subject: 'New delivery address', when: 'Monday' },
];

@Component({
  selector: 'app-fab-shortcut',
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
  host: { '(document:keydown.c)': 'composeByKey($event)' },
  template: `
    <div>
      <header slPageHeader material size="lg">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Inbox</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <ul slList aria-label="Inbox" fill="inset" inset variant="ruled">
          @for (entry of messages(); track entry.from) {
            <li slListItem>
              <div slListItemContent>
                <div slListItemBody>
                  <span slListItemLabel>{{ entry.from }}</span>
                  <span slListItemDescription>{{ entry.subject }}</span>
                </div>
                <div slListItemEnd>{{ entry.when }}</div>
              </div>
            </li>
          }
        </ul>
      </div>

      <div slFab [extended]="false">
        <button slFabButton shortcut="c" (click)="compose()">
          <span slFabIcon>
            <span slIcon><svg slGlyph name="pencil"></svg></span>
          </span>
          <span slFabLabel>Compose</span>
        </button>
      </div>
    </div>
  `,
})
export class FabShortcut {
  private readonly drafts = signal(0);
  readonly messages = computed(() => [
    ...Array.from({ length: this.drafts() }, (_, index) => ({
      from: `Draft ${this.drafts() - index}`,
      subject: 'No recipient yet',
      when: 'Now',
    })),
    ...MESSAGES,
  ]);

  compose() {
    this.drafts.update((drafts) => drafts + 1);
  }

  /** The button shows and announces the key; the application listens for it. */
  composeByKey(event: Event) {
    const { ctrlKey, metaKey } = event as KeyboardEvent;
    const typing = (event.target as Element).matches('input, textarea, [contenteditable]');
    if (!typing && !metaKey && !ctrlKey) this.compose();
  }
}
