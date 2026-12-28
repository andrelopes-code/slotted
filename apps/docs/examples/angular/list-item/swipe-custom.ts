import { Component, computed, signal } from '@angular/core';
import { SlIconButton } from '@slotted/angular/button';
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

/* Narrow soft actions with no word, larger icons and a quicker release with no spring. */
const LOOK = {
  '--slotted-list-item-swipe-action-icon-size': '1.5rem',
  '--slotted-list-item-swipe-action-inline-size': '4rem',
  '--slotted-list-item-swipe-duration': '320ms',
  '--slotted-list-item-swipe-easing': 'var(--slotted-easing-emphasized)',
};

const STAR = {
  '--slotted-list-item-swipe-action-background': 'var(--slotted-tone-warning-surface)',
  '--slotted-list-item-swipe-action-background-active': 'var(--slotted-tone-warning-subtle-hover)',
  '--slotted-list-item-swipe-action-color': 'var(--slotted-tone-warning-text)',
};

const MUTE = {
  '--slotted-list-item-swipe-action-background': 'var(--slotted-tone-info-surface)',
  '--slotted-list-item-swipe-action-background-active': 'var(--slotted-tone-info-subtle-hover)',
  '--slotted-list-item-swipe-action-color': 'var(--slotted-tone-info-text)',
};

const LANES = [
  { id: 'l1', name: 'Reno to Boise', note: '14 trucks a week' },
  { id: 'l2', name: 'Fresno to Portland', note: '9 trucks a week' },
  { id: 'l3', name: 'Tucson to Denver', note: '6 trucks a week' },
];

@Component({
  selector: 'app-list-item-swipe-custom',
  imports: [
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
  ],
  template: `
    <ul slList aria-label="Lanes" size="lg" variant="ruled" [style]="look">
      @for (lane of lanes(); track lane.id) {
        <li slListItem truncate>
          <div slListItemContent>
            <div slListItemBody>
              <span slListItemLabel>{{ lane.name }}</span>
              <span slListItemDescription
                >{{ lane.starred ? 'Starred · ' : '' }}{{ lane.muted ? 'Muted · ' : ''
                }}{{ lane.note }}</span
              >
            </div>
          </div>

          <div slListItemActions>
            <button
              slIconButton
              size="sm"
              type="button"
              variant="ghost"
              [attr.aria-label]="'Actions for ' + lane.name"
              [slMenuTriggerFor]="actions"
            >
              <svg slGlyph name="ellipsis"></svg>
            </button>
            <sl-menu #actions align="end">
              <button slMenuItem (select)="toggleStar(lane.id)">{{ lane.star }}</button>
              <button slMenuItem (select)="toggleMute(lane.id)">{{ lane.mute }}</button>
            </sl-menu>
          </div>

          <div slListItemSwipe>
            <button
              slListItemSwipeAction
              [attr.aria-label]="lane.mute"
              [style]="muteLook"
              (click)="toggleMute(lane.id)"
            >
              <svg slGlyph [name]="lane.muted ? 'bell' : 'eye-off'"></svg>
            </button>
            <button
              slListItemSwipeAction
              [attr.aria-label]="lane.star"
              [style]="starLook"
              (click)="toggleStar(lane.id)"
            >
              <svg slGlyph name="star"></svg>
            </button>
          </div>
        </li>
      }
    </ul>
  `,
})
export class ListItemSwipeCustom {
  protected readonly look = LOOK;
  protected readonly muteLook = MUTE;
  protected readonly starLook = STAR;

  private readonly starred = signal<string[]>([]);
  private readonly muted = signal<string[]>([]);

  protected readonly lanes = computed(() =>
    LANES.map((lane) => {
      const starred = this.starred().includes(lane.id);
      const muted = this.muted().includes(lane.id);

      return {
        ...lane,
        mute: muted ? 'Unmute' : 'Mute',
        muted,
        star: starred ? 'Remove the star' : 'Star',
        starred,
      };
    }),
  );

  protected toggleStar(id: string): void {
    this.starred.update((ids) => toggled(ids, id));
  }

  protected toggleMute(id: string): void {
    this.muted.update((ids) => toggled(ids, id));
  }
}

function toggled(ids: string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((each) => each !== id) : [...ids, id];
}
