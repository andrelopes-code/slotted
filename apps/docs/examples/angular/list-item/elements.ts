import { Component, signal } from '@angular/core';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemDescription,
  SlListItemLabel,
} from '@slotted/angular/list-item';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-list-item-elements',
  imports: [
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemLabel,
    SlStack,
    SlText,
  ],
  template: `
    <div slStack [gap]="3">
      <ul slList aria-label="Dock office" variant="ruled">
        <li slListItem>
          <div slListItemContent>
            <span slListItemBody>
              <span slListItemLabel>Dock 3 closes at 18:00</span>
              <span slListItemDescription>Read only, no interaction</span>
            </span>
          </div>
        </li>
        <li slListItem>
          <button slListItemContent type="button" (click)="print()">
            <span slListItemBody>
              <span slListItemLabel>Print the pick list</span>
              <span slListItemDescription>One command</span>
            </span>
          </button>
        </li>
        <li slListItem>
          <a slListItemContent href="#schedule" (click)="open($event)">
            <span slListItemBody>
              <span slListItemLabel>Carrier schedule</span>
              <span slListItemDescription>One destination</span>
            </span>
          </a>
        </li>
      </ul>
      <span slText size="sm" tone="muted">Last action: {{ last() }}</span>
    </div>
  `,
})
export class ListItemElementsExample {
  readonly last = signal('None yet');

  print() {
    this.last.set('Pick list sent to the printer');
  }

  open(event: MouseEvent) {
    event.preventDefault();
    this.last.set('Opened the carrier schedule');
  }
}
