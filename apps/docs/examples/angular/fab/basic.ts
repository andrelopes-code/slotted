import { Component, signal } from '@angular/core';
import { SlContainer } from '@slotted/angular/container';
import { SlFab, SlFabButton, SlFabIcon, SlFabLabel } from '@slotted/angular/fab';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemDescription,
  SlListItemEnd,
  SlListItemLabel,
} from '@slotted/angular/list-item';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';

const CUSTOMERS = ['Harbor Coffee', 'Pine & Salt', 'Vale Studio', 'Orchard Foods', 'Metro Supply'];

const ORDERS = Array.from({ length: 32 }, (_, index) => ({
  id: `NW-${20418 + index * 13}`,
  customer: CUSTOMERS[index % CUSTOMERS.length],
  total: `$${(128 + ((index * 217) % 1900)).toLocaleString('en-US')}.00`,
}));

@Component({
  selector: 'app-fab-basic',
  imports: [
    SlContainer,
    SlFab,
    SlFabButton,
    SlFabIcon,
    SlFabLabel,
    SlGlyph,
    SlIcon,
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemEnd,
    SlListItemLabel,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
  ],
  template: `
    <div style="padding-block-end: var(--slotted-fab-clearance)">
      <header slPageHeader material size="lg">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Orders</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <ul slList aria-label="Orders" fill="inset" inset variant="ruled">
          @for (entry of orders(); track entry.id) {
            <li slListItem>
              <div slListItemContent>
                <div slListItemBody>
                  <span slListItemLabel>{{ entry.id }}</span>
                  <span slListItemDescription>{{ entry.customer }}</span>
                </div>
                <div slListItemEnd>{{ entry.total }}</div>
              </div>
            </li>
          }
        </ul>
      </div>

      <div slFab>
        <button slFabButton (click)="create()">
          <span slFabIcon>
            <span slIcon><svg slGlyph name="plus"></svg></span>
          </span>
          <span slFabLabel>New order</span>
        </button>
      </div>
    </div>
  `,
})
export class FabBasic {
  readonly orders = signal(ORDERS);

  create() {
    const id = `NW-${20405 - (this.orders().length - ORDERS.length) * 13}`;
    this.orders.update((orders) => [{ id, customer: 'Harbor Coffee', total: '$0.00' }, ...orders]);
  }
}
