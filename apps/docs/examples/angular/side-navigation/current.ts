import { Component, signal } from '@angular/core';
import { SlButton } from '@slotted/angular/button';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlInline } from '@slotted/angular/inline';
import {
  SlSideNavigation,
  SlSideNavigationGroup,
  SlSideNavigationIcon,
  SlSideNavigationItem,
  SlSideNavigationLabel,
  SlSideNavigationLink,
  SlSideNavigationList,
  SlSideNavigationTrigger,
} from '@slotted/angular/side-navigation';
import { SlStack } from '@slotted/angular/stack';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-side-navigation-current',
  imports: [
    SlButton,
    SlGlyph,
    SlIcon,
    SlInline,
    SlSideNavigation,
    SlSideNavigationGroup,
    SlSideNavigationIcon,
    SlSideNavigationItem,
    SlSideNavigationLabel,
    SlSideNavigationLink,
    SlSideNavigationList,
    SlSideNavigationTrigger,
    SlStack,
    SlText,
  ],
  template: `<div slStack [gap]="4">
    <nav slSideNavigation [(value)]="value">
      <ul slSideNavigationList>
        <li slSideNavigationItem value="overview">
          <a slSideNavigationLink href="#overview"
            ><span slSideNavigationIcon
              ><span slIcon><svg slGlyph name="trending-up"></svg></span></span
            ><span slSideNavigationLabel>Overview</span></a
          >
        </li>
        <li slSideNavigationItem value="orders">
          <button slSideNavigationTrigger>
            <span slSideNavigationIcon
              ><span slIcon><svg slGlyph name="inbox"></svg></span></span
            ><span slSideNavigationLabel>Orders</span>
          </button>
          <ul slSideNavigationGroup>
            <li slSideNavigationItem value="all-orders">
              <a slSideNavigationLink href="#all-orders"
                ><span slSideNavigationLabel>All orders</span></a
              >
            </li>
            <li slSideNavigationItem value="late">
              <a slSideNavigationLink href="#late"><span slSideNavigationLabel>Late</span></a>
            </li>
            <li slSideNavigationItem value="shipped">
              <a slSideNavigationLink href="#shipped"><span slSideNavigationLabel>Shipped</span></a>
            </li>
          </ul>
        </li>
        <li slSideNavigationItem value="customers">
          <a slSideNavigationLink href="#customers"
            ><span slSideNavigationIcon
              ><span slIcon><svg slGlyph name="person"></svg></span></span
            ><span slSideNavigationLabel>Customers</span></a
          >
        </li>
      </ul>
    </nav>
    <div slInline [gap]="2">
      <button slButton size="sm" (click)="value.set('late')">Late orders</button
      ><button slButton size="sm" (click)="value.set('overview')">Overview</button>
    </div>
    <p slText size="sm" tone="muted">Current: {{ value() }}</p>
  </div>`,
})
export class SideNavigationCurrent {
  readonly value = signal<string | null>('overview');
}
