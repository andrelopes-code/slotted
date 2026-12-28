import { Component, signal } from '@angular/core';
import { SlButton, SlIconButton } from '@slotted/angular/button';
import { SlGlyph } from '@slotted/angular/icon';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemActions,
  SlListItemBody,
  SlListItemContent,
  SlListItemDescription,
  SlListItemLabel,
  SlListItemSwipe,
  SlListItemSwipeAction,
} from '@slotted/angular/list-item';
import { SlMenu, SlMenuItem, SlMenuTrigger } from '@slotted/angular/menu';
import { SlStack } from '@slotted/angular/stack';

const VISITS = [
  { id: 'v1', customer: 'Contoso Foods', slot: 'Monday, 09:00 to 11:00' },
  { id: 'v2', customer: 'Fabrikam Supply', slot: 'Monday, 13:00 to 15:00' },
  { id: 'v3', customer: 'Tailspin Toys', slot: 'Tuesday, 08:00 to 10:00' },
];

@Component({
  selector: 'app-list-item-swipe-open',
  imports: [
    SlButton,
    SlGlyph,
    SlIconButton,
    SlList,
    SlListItem,
    SlListItemActions,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemLabel,
    SlListItemSwipe,
    SlListItemSwipeAction,
    SlMenu,
    SlMenuItem,
    SlMenuTrigger,
    SlStack,
  ],
  template: `
    <div slStack [gap]="4">
      <button slButton type="button" variant="outline" (click)="open.set('v1')">
        Show me the swipe
      </button>

      <ul slList aria-label="Visits" size="lg" variant="framed">
        @for (visit of visits; track visit.id) {
          <li slListItem truncate>
            <div slListItemContent>
              <div slListItemBody>
                <span slListItemLabel>{{ visit.customer }}</span>
                <span slListItemDescription
                  >{{ pinned().includes(visit.id) ? 'Pinned · ' : '' }}{{ visit.slot }}</span
                >
              </div>
            </div>

            <div slListItemActions>
              <button
                slIconButton
                size="sm"
                type="button"
                variant="ghost"
                [attr.aria-label]="'Actions for ' + visit.customer"
                [slMenuTriggerFor]="actions"
              >
                <svg slGlyph name="ellipsis"></svg>
              </button>
              <sl-menu #actions align="end">
                <button slMenuItem (select)="pin(visit.id)">
                  {{ pinned().includes(visit.id) ? 'Unpin' : 'Pin' }}
                </button>
              </sl-menu>
            </div>

            <div
              slListItemSwipe
              [open]="open() === visit.id"
              (openChange)="change(visit.id, $event)"
            >
              <button slListItemSwipeAction tone="info" (click)="pin(visit.id)">
                <svg slGlyph [name]="pinned().includes(visit.id) ? 'pin-off' : 'pin'"></svg>
                {{ pinned().includes(visit.id) ? 'Unpin' : 'Pin' }}
              </button>
            </div>
          </li>
        }
      </ul>
    </div>
  `,
})
export class ListItemSwipeOpen {
  protected readonly visits = VISITS;
  protected readonly open = signal<string | null>(null);
  protected readonly pinned = signal<string[]>([]);

  protected pin(id: string): void {
    this.pinned.update((ids) =>
      ids.includes(id) ? ids.filter((each) => each !== id) : [...ids, id],
    );
  }

  /* A row that closes after another has opened leaves the other one open. */
  protected change(id: string, open: boolean): void {
    if (open) this.open.set(id);
    else if (this.open() === id) this.open.set(null);
  }
}
