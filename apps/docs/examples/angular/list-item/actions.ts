import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemActions,
  SlListItemBody,
  SlListItemContent,
  SlListItemDescription,
  SlListItemLabel,
} from '@slotted/angular/list-item';

@Component({
  selector: 'app-list-item-actions',
  imports: [
    SlButton,
    SlList,
    SlListItem,
    SlListItemActions,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemLabel,
  ],
  template: `
    <ul slList aria-label="Carriers" variant="ruled">
      @for (carrier of carriers; track carrier.id) {
        <li slListItem [disabled]="paused().includes(carrier.id)">
          <a slListItemContent [href]="'#' + carrier.id">
            <span slListItemBody>
              <span slListItemLabel>{{ carrier.name }}</span>
              <span slListItemDescription>{{ carrier.pickup }}</span>
            </span>
          </a>
          <span slListItemActions>
            <button
              slButton
              size="sm"
              variant="ghost"
              [attr.aria-label]="
                (paused().includes(carrier.id) ? 'Resume ' : 'Pause ') + carrier.name
              "
              (click)="toggle(carrier.id)"
            >
              {{ paused().includes(carrier.id) ? 'Resume' : 'Pause' }}
            </button>
          </span>
        </li>
      }
    </ul>
  `,
})
export class ListItemActionsExample {
  readonly carriers = [
    { id: 'ups', name: 'UPS Ground', pickup: 'Pickup at 16:30' },
    { id: 'fedex', name: 'FedEx Express', pickup: 'Pickup at 17:00' },
    { id: 'usps', name: 'USPS Priority', pickup: 'Drop-off by 18:00' },
  ];

  readonly paused = signal<string[]>(['fedex']);

  toggle(id: string) {
    this.paused.update((current) =>
      current.includes(id) ? current.filter((entry) => entry !== id) : [...current, id],
    );
  }
}
