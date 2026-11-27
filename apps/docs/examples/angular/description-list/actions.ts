import { Component } from '@angular/core';
import {
  SlDescriptionList,
  SlDescriptionListAction,
  SlDescriptionListDescription,
  SlDescriptionListItem,
  SlDescriptionListTerm,
} from '@slotted/angular/description-list';
import { SlLink } from '@slotted/angular/link';

@Component({
  selector: 'app-description-list-actions',
  imports: [
    SlDescriptionList,
    SlDescriptionListAction,
    SlDescriptionListDescription,
    SlDescriptionListItem,
    SlDescriptionListTerm,
    SlLink,
  ],
  template: `
    <div slDescriptionList variant="ruled">
      @for (row of rows; track row.term) {
        <div slDescriptionListItem>
          <dt slDescriptionListTerm>{{ row.term }}</dt>
          <dd slDescriptionListDescription>{{ row.value }}</dd>
          <dd slDescriptionListAction>
            <a slLink [href]="row.href">Change</a>
          </dd>
        </div>
      }
    </div>
  `,
})
export class DescriptionListActionsExample {
  protected readonly rows = [
    { term: 'Contact name', value: 'Dana Whitfield', href: '#contact-name' },
    { term: 'Contact email', value: 'dana.whitfield@meridian.example', href: '#contact-email' },
    { term: 'Billing address', value: '120 Harbor Road, Rotterdam', href: '#billing-address' },
  ];
}
