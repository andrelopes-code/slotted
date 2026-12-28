import { Component, computed, signal } from '@angular/core';
import { SlBadge } from '@slotted/angular/badge';
import { SlIconButton } from '@slotted/angular/button';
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

const STOPS = [
  { id: 's1', customer: 'Adventure Works', address: '18 Harbor Street' },
  { id: 's2', customer: 'Litware', address: '240 Canal Road' },
  { id: 's3', customer: 'Wide World', address: '7 Mill Lane' },
  { id: 's4', customer: 'Coho Winery', address: '91 Vine Avenue' },
];

@Component({
  selector: 'app-list-item-swipe-cards',
  imports: [
    SlBadge,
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
  ],
  template: `
    <ul slList aria-label="Stops" size="lg" variant="separated">
      @for (stop of stops(); track stop.id) {
        <li slListItem endPlacement="beside" truncate>
          <div slListItemContent>
            <div slListItemBody>
              <span slListItemLabel>{{ stop.customer }}</span>
              <span slListItemDescription>{{ stop.address }}</span>
            </div>
            <div slListItemEnd>
              @if (stop.late && !stop.done) {
                <span slBadge tone="warning">Late</span>
              }
              @if (stop.done) {
                <span slBadge tone="success">Delivered</span>
              }
            </div>
          </div>

          <div slListItemActions>
            <button
              slIconButton
              size="sm"
              type="button"
              variant="ghost"
              [attr.aria-label]="'Actions for ' + stop.customer"
              [slMenuTriggerFor]="actions"
            >
              <svg slGlyph name="ellipsis"></svg>
            </button>
            <sl-menu #actions align="end">
              <button slMenuItem (select)="toggleDone(stop.id)">
                {{ stop.done ? 'Reopen the stop' : 'Mark as delivered' }}
              </button>
              <button slMenuItem [disabled]="stop.done" (select)="toggleLate(stop.id)">
                {{ stop.late ? 'Back on time' : 'Report a delay' }}
              </button>
            </sl-menu>
          </div>

          <div slListItemSwipe fullSwipe>
            <button
              slListItemSwipeAction
              tone="warning"
              [disabled]="stop.done"
              (click)="toggleLate(stop.id)"
            >
              <svg slGlyph name="clock"></svg>
              {{ stop.late ? 'On time' : 'Late' }}
            </button>
            <button slListItemSwipeAction tone="success" (click)="toggleDone(stop.id)">
              <svg slGlyph [name]="stop.done ? 'rotate-ccw' : 'check'"></svg>
              {{ stop.done ? 'Reopen' : 'Delivered' }}
            </button>
          </div>
        </li>
      }
    </ul>
  `,
})
export class ListItemSwipeCards {
  private readonly done = signal(['s1']);
  private readonly late = signal<string[]>([]);

  protected readonly stops = computed(() =>
    STOPS.map((stop) => ({
      ...stop,
      done: this.done().includes(stop.id),
      late: this.late().includes(stop.id),
    })),
  );

  protected toggleDone(id: string): void {
    this.done.update((ids) => toggled(ids, id));
  }

  protected toggleLate(id: string): void {
    this.late.update((ids) => toggled(ids, id));
  }
}

function toggled(ids: string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((each) => each !== id) : [...ids, id];
}
