import { Component, computed, signal } from '@angular/core';
import { SlButton, SlIconButton } from '@slotted/angular/button';
import { SlGlyph } from '@slotted/angular/icon';
import { SlMenuItem } from '@slotted/angular/menu';
import {
  SlPageHeader,
  SlPageHeaderActions,
  SlPageHeaderHeading,
  SlPageHeaderMarks,
  SlPageHeaderNavigation,
  SlPageHeaderSubheading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlTag, SlTagBody } from '@slotted/angular/tag';
import { SlToolbar, SlToolbarItem, SlToolbarOverflow } from '@slotted/angular/toolbar';

const ORDERS = [
  { id: 'PO-2026-004519', supplier: 'Kiln & Co. Ceramics', status: 'Approved', tone: 'success' },
  {
    id: 'PO-2026-004520',
    supplier: 'Harbor & Pine Timber',
    status: 'Under review',
    tone: 'warning',
  },
  { id: 'PO-2026-004521', supplier: 'Aurora Logistics LLC', status: 'Rejected', tone: 'danger' },
  { id: 'PO-2026-004522', supplier: 'Atlas Freight', status: 'Draft', tone: 'secondary' },
] as const;

@Component({
  selector: 'app-page-header-actions',
  imports: [
    SlButton,
    SlGlyph,
    SlIconButton,
    SlMenuItem,
    SlPageHeader,
    SlPageHeaderActions,
    SlPageHeaderHeading,
    SlPageHeaderMarks,
    SlPageHeaderNavigation,
    SlPageHeaderSubheading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlTag,
    SlTagBody,
    SlToolbar,
    SlToolbarItem,
    SlToolbarOverflow,
  ],
  template: `
    <header slPageHeader>
      <div slPageHeaderTitleArea>
        <div slPageHeaderTitleRow>
          <div slPageHeaderTitle>
            <h1 slPageHeaderHeading>Purchase order {{ order().id }}</h1>
            <div slPageHeaderMarks>
              <span slTag [tone]="order().tone"
                ><span slTagBody>{{ order().status }}</span></span
              >
            </div>
            <p slPageHeaderSubheading>{{ order().supplier }}</p>
          </div>
          <div slPageHeaderActions>
            <div slToolbar aria-label="Order actions" overflow="menu">
              <div slToolbarItem [slToolbarItemCounterpart]="print">
                <button slButton variant="ghost">Print</button>
              </div>
              <div slToolbarItem [slToolbarItemCounterpart]="duplicate">
                <button slButton variant="ghost">Duplicate</button>
              </div>
              <div slToolbarItem [slToolbarItemCounterpart]="export">
                <button slButton variant="ghost">Export</button>
              </div>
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
            <button
              slIconButton
              aria-label="Previous order"
              variant="ghost"
              [disabled]="index() === 0"
              (click)="index.set(index() - 1)"
            >
              <svg slGlyph name="chevron-left"></svg>
            </button>
            <button
              slIconButton
              aria-label="Next order"
              variant="ghost"
              [disabled]="index() === orders.length - 1"
              (click)="index.set(index() + 1)"
            >
              <svg slGlyph name="chevron-right"></svg>
            </button>
          </div>
        </div>
      </div>
    </header>

    <ng-template #print><button slMenuItem>Print</button></ng-template>
    <ng-template #duplicate><button slMenuItem>Duplicate</button></ng-template>
    <ng-template #export><button slMenuItem>Export</button></ng-template>
    <ng-template #reject><button slMenuItem>Reject</button></ng-template>
  `,
})
export class PageHeaderActions {
  protected readonly orders = ORDERS;
  protected readonly index = signal(1);
  protected readonly order = computed(() => ORDERS[this.index()] ?? ORDERS[0]);
}
