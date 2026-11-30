import { Component, signal } from '@angular/core';
import {
  SlPageHeader,
  SlPageHeaderArea,
  SlPageHeaderContent,
  SlPageHeaderControls,
  SlPageHeaderDescription,
  SlPageHeaderHeading,
  SlPageHeaderPin,
  SlPageHeaderSubheading,
  SlPageHeaderTabs,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
  SlPageHeaderToggle,
} from '@slotted/angular/page-header';
import { SlStack } from '@slotted/angular/stack';
import { SlTab, SlTabList, SlTabs } from '@slotted/angular/tabs';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-page-header-tabs',
  imports: [
    SlPageHeader,
    SlPageHeaderArea,
    SlPageHeaderContent,
    SlPageHeaderControls,
    SlPageHeaderDescription,
    SlPageHeaderHeading,
    SlPageHeaderPin,
    SlPageHeaderSubheading,
    SlPageHeaderTabs,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlPageHeaderToggle,
    SlStack,
    SlTab,
    SlTabList,
    SlTabs,
    SlText,
  ],
  template: `
    <div slStack [gap]="4">
      <header slPageHeader>
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Customer Harbor &amp; Pine</h1>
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
          <button slPageHeaderPin></button>
        </div>
        <div slPageHeaderTabs>
          <div slTabs [value]="tab()" (valueChange)="tab.set($event.value ?? tab())">
            <div slTabList aria-label="Customer sections">
              <div slTab controls="customer-section" value="orders">Orders</div>
              <div slTab controls="customer-section" value="invoices">Invoices</div>
              <div slTab controls="customer-section" value="payments">Payments</div>
            </div>
          </div>
        </div>
      </header>
      <p id="customer-section" slText size="sm">{{ sections[tab()] }}</p>
    </div>
  `,
})
export class PageHeaderTabsExample {
  protected readonly sections: Record<string, string> = {
    orders: '12 open orders, $14,380.00 in total.',
    invoices: 'INV-20877 and INV-20902 are past due: $2,146.50.',
    payments: 'Last payment: $3,200.00 on September 30, 2026.',
  };
  protected readonly tab = signal('invoices');
}
