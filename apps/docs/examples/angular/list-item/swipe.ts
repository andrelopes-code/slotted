import { Component, computed, inject, signal } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlButton, SlIconButton } from '@slotted/angular/button';
import { SlContainer } from '@slotted/angular/container';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemActions,
  SlListItemBody,
  SlListItemContent,
  SlListItemDescription,
  SlListItemEnd,
  SlListItemLabel,
  SlListItemStart,
  SlListItemSwipe,
  SlListItemSwipeAction,
} from '@slotted/angular/list-item';
import { SlMenu, SlMenuItem, SlMenuSeparator, SlMenuTrigger } from '@slotted/angular/menu';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlToastRegion, SlToastService, type ToastInput } from '@slotted/angular/toast';

const MESSAGES = [
  { id: 'm1', from: 'Maria Chen', subject: 'Dock 4 is clear for the Reno pallets', time: '09:42' },
  { id: 'm2', from: 'Contoso Foods', subject: 'Invoice SO-10483 is approved', time: '09:18' },
  { id: 'm3', from: 'Tomás Rivera', subject: 'Two cartons short on SO-10484', time: '08:55' },
  { id: 'm4', from: 'Fabrikam Supply', subject: 'New price list for January', time: '08:31' },
  { id: 'm5', from: 'Aisha Khan', subject: 'Photos of the damaged crate', time: '08:02' },
  { id: 'm6', from: 'Adventure Works', subject: 'Can we move Friday to 14:00', time: 'Sun' },
  { id: 'm7', from: 'Jonas Weber', subject: 'Shift plan for the first week', time: 'Sun' },
  { id: 'm8', from: 'Litware', subject: 'Return label for SO-10466', time: 'Sat' },
  { id: 'm9', from: 'Priya Nair', subject: 'Count of aisle 12 is done', time: 'Sat' },
  { id: 'm10', from: 'Tailspin Toys', subject: 'Thank you for the fast delivery', time: 'Fri' },
  { id: 'm11', from: 'Marcus Lee', subject: 'Forklift 3 is back from service', time: 'Fri' },
  { id: 'm12', from: 'Wide World', subject: 'Customs papers for SO-10459', time: 'Thu' },
];

@Component({
  selector: 'app-list-item-swipe',
  imports: [
    SlAvatar,
    SlButton,
    SlContainer,
    SlGlyph,
    SlIcon,
    SlIconButton,
    SlList,
    SlListItem,
    SlListItemActions,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemEnd,
    SlListItemLabel,
    SlListItemStart,
    SlListItemSwipe,
    SlListItemSwipeAction,
    SlMenu,
    SlMenuItem,
    SlMenuSeparator,
    SlMenuTrigger,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlToastRegion,
  ],
  /* A queue for this example. The root service serves the whole application. */
  providers: [SlToastService],
  template: `
    <div>
      <header slPageHeader size="lg">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Inbox</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <ul slList aria-label="Messages" fill="inset" inset size="lg" variant="ruled">
          @for (message of messages(); track message.id) {
            <li slListItem truncate>
              <button slListItemContent type="button">
                <span slListItemStart><span slAvatar size="sm" [name]="message.from"></span></span>
                <span slListItemBody>
                  <span slListItemLabel>
                    @if (message.unread) {
                      <strong>{{ message.from }}</strong>
                    } @else {
                      {{ message.from }}
                    }
                  </span>
                  <span slListItemDescription>{{ message.subject }}</span>
                </span>
                <span slListItemEnd>{{ message.time }}</span>
              </button>

              <div slListItemActions>
                <button
                  slIconButton
                  size="sm"
                  type="button"
                  variant="ghost"
                  [attr.aria-label]="'Actions for ' + message.from"
                  [slMenuTriggerFor]="actions"
                >
                  <svg slGlyph name="ellipsis"></svg>
                </button>
                <sl-menu #actions align="end">
                  <button slMenuItem (select)="toggle(message.id)">
                    {{ message.unread ? 'Mark as read' : 'Mark as unread' }}
                  </button>
                  <button slMenuItem (select)="remove(message.id, 'Message archived', undo)">
                    Archive
                  </button>
                  <hr slMenuSeparator />
                  <button
                    slMenuItem
                    tone="danger"
                    (select)="remove(message.id, 'Message deleted', undo)"
                  >
                    Delete
                  </button>
                </sl-menu>
              </div>

              <div slListItemSwipe side="start">
                <button slListItemSwipeAction tone="accent" (click)="toggle(message.id)">
                  <svg slGlyph [name]="message.unread ? 'eye' : 'eye-off'"></svg>
                  {{ message.unread ? 'Read' : 'Unread' }}
                </button>
              </div>

              <div slListItemSwipe side="end">
                <button
                  slListItemSwipeAction
                  removes
                  (click)="remove(message.id, 'Message archived', undo)"
                >
                  <span slIcon>
                    <svg
                      fill="none"
                      stroke="currentColor"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      viewBox="0 0 24 24"
                    >
                      <path d="M3 3h18v5H3z" />
                      <path d="M5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8" />
                      <path d="M10 12h4" />
                    </svg>
                  </span>
                  Archive
                </button>
                <button
                  slListItemSwipeAction
                  removes
                  tone="danger"
                  (click)="remove(message.id, 'Message deleted', undo)"
                >
                  <svg slGlyph name="trash"></svg>
                  Delete
                </button>
              </div>
            </li>
          }
        </ul>
      </div>

      <sl-toast-region />
    </div>

    <ng-template #undo let-toast>
      <button slButton size="sm" type="button" variant="outline" (click)="restore(toast.id)">
        Undo
      </button>
    </ng-template>
  `,
})
export class ListItemSwipeExample {
  private readonly toasts = inject(SlToastService);
  private readonly read = signal(['m2', 'm4', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11', 'm12']);
  /** The messages out of the list, each with the toast that offers it back. */
  private readonly gone = signal<{ id: string; toast: string }[]>([]);

  protected readonly messages = computed(() =>
    MESSAGES.filter(({ id }) => !this.gone().some((each) => each.id === id)).map((message) => ({
      ...message,
      unread: !this.read().includes(message.id),
    })),
  );

  protected toggle(id: string): void {
    this.read.update((ids) =>
      ids.includes(id) ? ids.filter((each) => each !== id) : [...ids, id],
    );
  }

  protected remove(id: string, title: string, undo: NonNullable<ToastInput['actions']>): void {
    const toast = this.toasts.show({ actions: undo, hideIcon: true, title });
    this.gone.update((all) => [...all, { id, toast }]);
  }

  protected restore(toast: string): void {
    this.gone.update((all) => all.filter((each) => each.toast !== toast));
    this.toasts.dismiss(toast);
  }
}
