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
import { SlTab, SlTabList, SlTabPanel, SlTabs } from '@slotted/angular/tabs';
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
    SlTabPanel,
    SlTabs,
    SlText,
  ],
  template: `
    <div slTabs [value]="tab()" (valueChange)="tab.set($event.value ?? tab())">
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
            <div slTabList aria-label="Customer sections">
              <div slTab value="orders">Orders</div>
              <div slTab value="invoices">Invoices</div>
              <div slTab value="payments">Payments</div>
            </div>
          </div>
        </header>
        <div slTabPanel value="orders">
          <p slText size="sm">12 open orders, $14,380.00 in total.</p>
        </div>
        <div slTabPanel value="invoices">
          <p slText size="sm">INV-20877 and INV-20902 are past due: $2,146.50.</p>
        </div>
        <div slTabPanel value="payments">
          <p slText size="sm">Last payment: $3,200.00 on September 30, 2026.</p>
        </div>
      </div>
    </div>
  `,
})
export class PageHeaderTabsExample {
  protected readonly tab = signal('invoices');
}
