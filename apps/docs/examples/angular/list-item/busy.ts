import { Component, signal } from '@angular/core';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemDescription,
  SlListItemLabel,
} from '@slotted/angular/list-item';

@Component({
  selector: 'app-list-item-busy',
  imports: [
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemLabel,
  ],
  template: `
    <ul slList aria-label="Finance commands" variant="ruled">
      <li slListItem [loading]="publishing()">
        <button slListItemContent type="button" (click)="publish()">
          <span slListItemBody>
            <span slListItemLabel>Publish the autumn price list</span>
            <span slListItemDescription>Takes 2.5 seconds</span>
          </span>
        </button>
      </li>
      <li slListItem disabled>
        <a slListItemContent href="#exports">
          <span slListItemBody>
            <span slListItemLabel>Exports</span>
            <span slListItemDescription>Unavailable while the index rebuilds</span>
          </span>
        </a>
      </li>
      <li slListItem disabled>
        <button slListItemContent type="button">
          <span slListItemBody>
            <span slListItemLabel>Close the fiscal period</span>
            <span slListItemDescription>Open invoices remain</span>
          </span>
        </button>
      </li>
    </ul>
  `,
})
export class ListItemBusyExample {
  readonly publishing = signal(false);

  publish() {
    this.publishing.set(true);
    setTimeout(() => this.publishing.set(false), 2500);
  }
}
