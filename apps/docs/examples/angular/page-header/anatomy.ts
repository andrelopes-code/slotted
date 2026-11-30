import { Component, signal } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import {
  SlBreadcrumb,
  SlBreadcrumbItem,
  SlBreadcrumbLink,
  SlBreadcrumbList,
  SlBreadcrumbPage,
} from '@slotted/angular/breadcrumb';
import { SlButton, SlIconButton } from '@slotted/angular/button';
import {
  SlDescriptionList,
  SlDescriptionListDescription,
  SlDescriptionListItem,
  SlDescriptionListTerm,
} from '@slotted/angular/description-list';
import { SlGlyph } from '@slotted/angular/icon';
import { SlMenuItem } from '@slotted/angular/menu';
import {
  SlPageHeader,
  SlPageHeaderActions,
  SlPageHeaderArea,
  SlPageHeaderBack,
  SlPageHeaderBreadcrumbs,
  SlPageHeaderContent,
  SlPageHeaderControls,
  SlPageHeaderDescription,
  SlPageHeaderFigure,
  SlPageHeaderHeading,
  SlPageHeaderMarks,
  SlPageHeaderNav,
  SlPageHeaderNavigation,
  SlPageHeaderPin,
  SlPageHeaderSubheading,
  SlPageHeaderTabs,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
  SlPageHeaderToggle,
  SlPageHeaderVisual,
} from '@slotted/angular/page-header';
import { SlStack } from '@slotted/angular/stack';
import { SlTab, SlTabList, SlTabs } from '@slotted/angular/tabs';
import { SlTag, SlTagBody } from '@slotted/angular/tag';
import { SlToolbar, SlToolbarItem, SlToolbarOverflow } from '@slotted/angular/toolbar';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-page-header-anatomy',
  imports: [
    SlAvatar,
    SlBreadcrumb,
    SlBreadcrumbItem,
    SlBreadcrumbLink,
    SlBreadcrumbList,
    SlBreadcrumbPage,
    SlButton,
    SlDescriptionList,
    SlDescriptionListDescription,
    SlDescriptionListItem,
    SlDescriptionListTerm,
    SlGlyph,
    SlIconButton,
    SlMenuItem,
    SlPageHeader,
    SlPageHeaderActions,
    SlPageHeaderArea,
    SlPageHeaderBack,
    SlPageHeaderBreadcrumbs,
    SlPageHeaderContent,
    SlPageHeaderControls,
    SlPageHeaderDescription,
    SlPageHeaderFigure,
    SlPageHeaderHeading,
    SlPageHeaderMarks,
    SlPageHeaderNav,
    SlPageHeaderNavigation,
    SlPageHeaderPin,
    SlPageHeaderSubheading,
    SlPageHeaderTabs,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlPageHeaderToggle,
    SlPageHeaderVisual,
    SlStack,
    SlTab,
    SlTabList,
    SlTabs,
    SlTag,
    SlTagBody,
    SlText,
    SlToolbar,
    SlToolbarItem,
    SlToolbarOverflow,
  ],
  template: `
    <div slStack [gap]="4">
      <header slPageHeader>
        <div slPageHeaderTitleArea>
          <div slPageHeaderNav>
            <a slPageHeaderBack href="#">Purchase orders</a>
            <div slPageHeaderBreadcrumbs>
              <nav slBreadcrumb>
                <ol slBreadcrumbList>
                  <li slBreadcrumbItem><a slBreadcrumbLink href="#">Purchasing</a></li>
                  <li slBreadcrumbItem><a slBreadcrumbLink href="#">Orders</a></li>
                  <li slBreadcrumbItem><span slBreadcrumbPage>PO-2026-004521</span></li>
                </ol>
              </nav>
            </div>
          </div>
          <div slPageHeaderTitleRow>
            <div slPageHeaderVisual>
              <span slAvatar name="Aurora Logistics" shape="square" size="lg" tone="accent"></span>
            </div>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Purchase order PO-2026-004521</h1>
              <div slPageHeaderMarks>
                <span slTag tone="warning"><span slTagBody>Under review</span></span>
              </div>
              <p slPageHeaderSubheading>Aurora Logistics LLC</p>
            </div>
            <div slPageHeaderActions>
              <div slToolbar aria-label="Order actions" overflow="menu">
                <div slToolbarItem [slToolbarItemCounterpart]="reject">
                  <button slButton variant="outline">Reject</button>
                </div>
                <div slToolbarItem>
                  <button slButton tone="accent">Approve</button>
                </div>
                <sl-toolbar-overflow />
              </div>
            </div>
            <div slPageHeaderNavigation>
              <button slIconButton aria-label="Previous order" variant="ghost">
                <svg slGlyph name="chevron-left"></svg>
              </button>
              <button slIconButton aria-label="Next order" variant="ghost">
                <svg slGlyph name="chevron-right"></svg>
              </button>
            </div>
          </div>
        </div>
        <div slPageHeaderArea>
          <div slPageHeaderFigure>
            <span slAvatar name="Radial tire 22.5" shape="square" size="xl" tone="secondary"></span>
          </div>
          <div slPageHeaderContent>
            <p slPageHeaderDescription>
              Replenishment of 22.5-inch radial tires for the Tacoma fleet. Delivery is expected on
              September 24, 2026.
            </p>
            <div slDescriptionList>
              <div slDescriptionListItem>
                <dt slDescriptionListTerm>Total</dt>
                <dd slDescriptionListDescription>$148,320.00</dd>
              </div>
              <div slDescriptionListItem>
                <dt slDescriptionListTerm>Items</dt>
                <dd slDescriptionListDescription>36</dd>
              </div>
              <div slDescriptionListItem>
                <dt slDescriptionListTerm>Buyer</dt>
                <dd slDescriptionListDescription>Marina Duarte</dd>
              </div>
            </div>
          </div>
        </div>
        <div slPageHeaderControls>
          <button slPageHeaderToggle></button>
          <button slPageHeaderPin></button>
        </div>
        <div slPageHeaderTabs>
          <div slTabs [value]="tab()" (valueChange)="tab.set($event.value ?? tab())">
            <div slTabList aria-label="Order sections">
              <div slTab controls="order-section" value="summary">Summary</div>
              <div slTab controls="order-section" value="items">Items</div>
              <div slTab controls="order-section" value="history">History</div>
            </div>
          </div>
        </div>
      </header>
      <p id="order-section" slText size="sm">{{ sections[tab()] }}</p>
    </div>

    <ng-template #reject><button slMenuItem>Reject</button></ng-template>
  `,
})
export class PageHeaderAnatomy {
  protected readonly sections: Record<string, string> = {
    summary: 'Approved by finance on September 8, 2026.',
    items: '36 items across 4 tire models.',
    history: 'Created by Marina Duarte on September 7, 2026.',
  };
  protected readonly tab = signal('items');
}
