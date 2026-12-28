import { Component, signal } from '@angular/core';
import { SlContainer } from '@slotted/angular/container';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemEnd,
  SlListItemLabel,
} from '@slotted/angular/list-item';
import {
  SlPageHeader,
  SlPageHeaderArea,
  SlPageHeaderBack,
  SlPageHeaderContent,
  SlPageHeaderControls,
  SlPageHeaderDescription,
  SlPageHeaderHeading,
  SlPageHeaderNav,
  SlPageHeaderSubheading,
  SlPageHeaderTabs,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
  SlPageHeaderToggle,
} from '@slotted/angular/page-header';
import { SlTab, SlTabList, SlTabs } from '@slotted/angular/tabs';

@Component({
  selector: 'app-page-header-elastic-record',
  imports: [
    SlContainer,
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemEnd,
    SlListItemLabel,
    SlPageHeader,
    SlPageHeaderArea,
    SlPageHeaderBack,
    SlPageHeaderContent,
    SlPageHeaderControls,
    SlPageHeaderDescription,
    SlPageHeaderHeading,
    SlPageHeaderNav,
    SlPageHeaderSubheading,
    SlPageHeaderTabs,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlPageHeaderToggle,
    SlTab,
    SlTabList,
    SlTabs,
  ],
  template: `
    <div>
      <header slPageHeader elastic material>
        <div slPageHeaderTitleArea>
          <div slPageHeaderNav>
            <a slPageHeaderBack href="#">Customers</a>
          </div>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Harbor &amp; Pine</h1>
              <p slPageHeaderSubheading>Account 20877 · Net 30</p>
            </div>
          </div>
        </div>
        <div slPageHeaderArea>
          <div slPageHeaderContent>
            <p slPageHeaderDescription>
              Wholesale customer since 2019, invoiced monthly with a 2% early-payment discount.
            </p>
          </div>
        </div>
        <div slPageHeaderControls>
          <button slPageHeaderToggle></button>
        </div>
        <div slPageHeaderTabs>
          <div slTabs [value]="tab()" (valueChange)="tab.set($event.value ?? tab())">
            <div slTabList aria-label="Customer sections">
              <div slTab controls="customer-invoices" value="orders">Orders</div>
              <div slTab controls="customer-invoices" value="invoices">Invoices</div>
              <div slTab controls="customer-invoices" value="payments">Payments</div>
            </div>
          </div>
        </div>
      </header>
      <div slContainer>
        <ul slList id="customer-invoices" aria-label="Invoices" inset variant="ruled">
          @for (invoice of invoices; track invoice.id) {
            <li slListItem>
              <div slListItemContent>
                <span slListItemBody>
                  <span slListItemLabel>{{ invoice.id }}</span>
                </span>
                <span slListItemEnd>{{ invoice.amount }}</span>
              </div>
            </li>
          }
        </ul>
      </div>
    </div>
  `,
})
export class PageHeaderElasticRecord {
  protected readonly tab = signal('invoices');
  protected readonly invoices = Array.from({ length: 30 }, (_, index) => ({
    id: `INV-${20877 + index * 3}`,
    amount: `$${(1240 + ((index * 731) % 4200)).toLocaleString('en-US')}.00`,
  }));
}
