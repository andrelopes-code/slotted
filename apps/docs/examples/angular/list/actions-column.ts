import { Component } from '@angular/core';
import { SlIconButton } from '@slotted/angular/button';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemActions,
  SlListItemBody,
  SlListItemContent,
  SlListItemEnd,
  SlListItemLabel,
} from '@slotted/angular/list-item';

@Component({
  selector: 'app-list-actions-column',
  imports: [
    SlGlyph,
    SlIcon,
    SlIconButton,
    SlList,
    SlListItem,
    SlListItemActions,
    SlListItemBody,
    SlListItemContent,
    SlListItemEnd,
    SlListItemLabel,
  ],
  template: `
    <ul slList actionsColumn="reserve" aria-label="Scheduled payments" variant="ruled">
      @for (payment of payments; track payment.payee) {
        <li slListItem endPlacement="beside">
          <div slListItemContent>
            <span slListItemBody>
              <span slListItemLabel>{{ payment.payee }}</span>
            </span>
            <span slListItemEnd>{{ payment.amount }}</span>
          </div>
          @if (payment.editable) {
            <span slListItemActions>
              <button
                slIconButton
                variant="ghost"
                [attr.aria-label]="'Options for ' + payment.payee"
              >
                <span slIcon><svg slGlyph name="ellipsis"></svg></span>
              </button>
            </span>
          }
        </li>
      }
    </ul>
  `,
})
export class ListActionsColumnExample {
  readonly payments = [
    { payee: 'Northwind Traders', amount: '$1,240.00', editable: true },
    { payee: 'Contoso Freight', amount: '$86.10', editable: false },
    { payee: 'Fabrikam Supplies', amount: '$412.75', editable: true },
  ];
}
