import { Component, signal } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlKbd } from '@slotted/angular/kbd';
import {
  SlSideNavigation,
  SlSideNavigationCount,
  SlSideNavigationDivider,
  SlSideNavigationEnd,
  SlSideNavigationIcon,
  SlSideNavigationItem,
  SlSideNavigationLabel,
  SlSideNavigationLink,
  SlSideNavigationList,
  SlSideNavigationSection,
  SlSideNavigationSectionLabel,
} from '@slotted/angular/side-navigation';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-side-navigation-sections',
  imports: [
    SlGlyph,
    SlIcon,
    SlKbd,
    SlSideNavigation,
    SlSideNavigationCount,
    SlSideNavigationDivider,
    SlSideNavigationEnd,
    SlSideNavigationIcon,
    SlSideNavigationItem,
    SlSideNavigationLabel,
    SlSideNavigationLink,
    SlSideNavigationList,
    SlSideNavigationSection,
    SlSideNavigationSectionLabel,
    SlStack,
    SlText,
  ],
  template: `<div slStack [gap]="4">
    <nav slSideNavigation value="orders">
      <div slSideNavigationSection>
        <div slSideNavigationSectionLabel>Operations</div>
        <ul slSideNavigationList>
          <li slSideNavigationItem value="orders">
            <a slSideNavigationLink href="#orders"
              ><span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="inbox"></svg></span></span
              ><span slSideNavigationLabel>Orders</span><span slSideNavigationCount>128</span></a
            >
          </li>
          <li slSideNavigationItem value="shipments">
            <a slSideNavigationLink href="#shipments"
              ><span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="calendar"></svg></span></span
              ><span slSideNavigationLabel>Shipments</span></a
            >
          </li>
          <li slSideNavigationItem value="returns">
            <a slSideNavigationLink href="#returns"
              ><span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="rotate-ccw"></svg></span></span
              ><span slSideNavigationLabel>Returns</span></a
            >
          </li>
        </ul>
      </div>
      <div slSideNavigationSection>
        <div slSideNavigationSectionLabel>Finance</div>
        <ul slSideNavigationList>
          <li slSideNavigationItem value="invoices">
            <a slSideNavigationLink href="#invoices"
              ><span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="file-text"></svg></span></span
              ><span slSideNavigationLabel>Invoices</span></a
            >
          </li>
          <li slSideNavigationItem value="payouts">
            <a slSideNavigationLink href="#payouts"
              ><span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="trending-up"></svg></span></span
              ><span slSideNavigationLabel>Payouts</span></a
            >
          </li>
          <li slSideNavigationDivider></li>
          <li slSideNavigationItem value="new-order">
            <button slSideNavigationLink (click)="last.set('New order')">
              <span slSideNavigationIcon
                ><span slIcon><svg slGlyph name="plus"></svg></span></span
              ><span slSideNavigationLabel>New order</span
              ><span slSideNavigationEnd><kbd slKbd>N</kbd></span>
            </button>
          </li>
        </ul>
      </div>
    </nav>
    <p slText size="sm" tone="muted">Last command: {{ last() }}</p>
  </div>`,
})
export class SideNavigationSections {
  readonly last = signal('None yet');
}
