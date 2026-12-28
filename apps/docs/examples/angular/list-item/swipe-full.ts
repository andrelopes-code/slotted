import { Component, computed, inject, signal } from '@angular/core';
import { SlButton, SlIconButton } from '@slotted/angular/button';
import { SlContainer } from '@slotted/angular/container';
import { SlGlyph } from '@slotted/angular/icon';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemActions,
  SlListItemBody,
  SlListItemContent,
  SlListItemDescription,
  SlListItemEnd,
  SlListItemLabel,
  SlListItemSwipe,
  SlListItemSwipeAction,
} from '@slotted/angular/list-item';
import { SlMenu, SlMenuItem, SlMenuTrigger } from '@slotted/angular/menu';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlToastRegion, SlToastService, type ToastInput } from '@slotted/angular/toast';

const REQUESTS = [
  { id: 'PR-2041', item: 'Pallet wrap, 40 rolls', by: 'Maria Chen', total: '$612.00' },
  { id: 'PR-2042', item: 'Forklift battery', by: 'Marcus Lee', total: '$1,980.00' },
  { id: 'PR-2043', item: 'Label printer ribbon', by: 'Priya Nair', total: '$84.50' },
  { id: 'PR-2044', item: 'Safety gloves, 200 pairs', by: 'Aisha Khan', total: '$430.00' },
  { id: 'PR-2045', item: 'Dock light, 2 units', by: 'Jonas Weber', total: '$256.00' },
  { id: 'PR-2046', item: 'Cold chain sensors', by: 'Tomás Rivera', total: '$1,145.00' },
];

@Component({
  selector: 'app-list-item-swipe-full',
  imports: [
    SlButton,
    SlContainer,
    SlGlyph,
    SlIconButton,
    SlList,
    SlListItem,
    SlListItemActions,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemEnd,
    SlListItemLabel,
    SlListItemSwipe,
    SlListItemSwipeAction,
    SlMenu,
    SlMenuItem,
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
              <h1 slPageHeaderHeading>Approvals</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <ul slList aria-label="Purchase requests" fill="inset" inset size="lg" variant="ruled">
          @for (request of open(); track request.id) {
            <li slListItem endPlacement="beside" truncate>
              <div slListItemContent>
                <div slListItemBody>
                  <span slListItemLabel>{{ request.item }}</span>
                  <span slListItemDescription>{{ request.id }} · {{ request.by }}</span>
                </div>
                <div slListItemEnd>{{ request.total }}</div>
              </div>

              <div slListItemActions>
                <button
                  slIconButton
                  size="sm"
                  type="button"
                  variant="ghost"
                  [attr.aria-label]="'Answer ' + request.id"
                  [slMenuTriggerFor]="actions"
                >
                  <svg slGlyph name="ellipsis"></svg>
                </button>
                <sl-menu #actions align="end">
                  <button slMenuItem (select)="answer(request.id, 'approved', undo)">
                    Approve
                  </button>
                  <button slMenuItem tone="danger" (select)="answer(request.id, 'declined', undo)">
                    Decline
                  </button>
                </sl-menu>
              </div>

              <div slListItemSwipe fullSwipe side="start">
                <button
                  slListItemSwipeAction
                  removes
                  tone="success"
                  (click)="answer(request.id, 'approved', undo)"
                >
                  <svg slGlyph name="check"></svg>
                  Approve
                </button>
              </div>

              <div slListItemSwipe fullSwipe side="end">
                <button
                  slListItemSwipeAction
                  removes
                  tone="danger"
                  (click)="answer(request.id, 'declined', undo)"
                >
                  <svg slGlyph name="x"></svg>
                  Decline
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
export class ListItemSwipeFull {
  private readonly toasts = inject(SlToastService);
  /** The requests out of the list, each with the toast that offers it back. */
  private readonly answered = signal<{ id: string; toast: string }[]>([]);

  protected readonly open = computed(() =>
    REQUESTS.filter(({ id }) => !this.answered().some((each) => each.id === id)),
  );

  protected answer(
    id: string,
    answer: 'approved' | 'declined',
    undo: NonNullable<ToastInput['actions']>,
  ): void {
    const toast = this.toasts.show({ actions: undo, hideIcon: true, title: `${id} ${answer}` });
    this.answered.update((all) => [...all, { id, toast }]);
  }

  protected restore(toast: string): void {
    this.answered.update((all) => all.filter((each) => each.toast !== toast));
    this.toasts.dismiss(toast);
  }
}
