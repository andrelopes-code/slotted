import { Component } from '@angular/core';
import {
  SlDescriptionList,
  SlDescriptionListDescription,
  SlDescriptionListItem,
  SlDescriptionListTerm,
} from '@slotted/angular/description-list';

@Component({
  selector: 'app-description-list-span',
  imports: [
    SlDescriptionList,
    SlDescriptionListDescription,
    SlDescriptionListItem,
    SlDescriptionListTerm,
  ],
  template: `
    <div slDescriptionList [columns]="2" termWidth="8rem" variant="ruled">
      <div slDescriptionListItem>
        <dt slDescriptionListTerm>Supplier</dt>
        <dd slDescriptionListDescription>Meridian Packaging</dd>
      </div>

      <div slDescriptionListItem>
        <dt slDescriptionListTerm>Lead time</dt>
        <dd slDescriptionListDescription>6 days</dd>
      </div>

      <div slDescriptionListItem [span]="2">
        <dt slDescriptionListTerm>Delivery address</dt>
        <dd slDescriptionListDescription>
          Dock 4, 120 Harbor Road, 3011 AB Rotterdam, Netherlands
        </dd>
      </div>

      <div slDescriptionListItem [span]="3">
        <dt slDescriptionListTerm>Receiving window</dt>
        <dd slDescriptionListDescription>Tuesday and Friday, 06:00 to 10:00</dd>
      </div>

      <div slDescriptionListItem>
        <dt slDescriptionListTerm>Payment terms</dt>
        <dd slDescriptionListDescription>Net 30</dd>
      </div>

      <div slDescriptionListItem>
        <dt slDescriptionListTerm>Currency</dt>
        <dd slDescriptionListDescription>EUR</dd>
      </div>
    </div>
  `,
})
export class DescriptionListSpanExample {}
