import { Component } from '@angular/core';
import { SlBadge } from '@slotted/angular/badge';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import {
  SlSideNavigation,
  SlSideNavigationCount,
  SlSideNavigationEnd,
  SlSideNavigationGroup,
  SlSideNavigationIcon,
  SlSideNavigationItem,
  SlSideNavigationLabel,
  SlSideNavigationLink,
  SlSideNavigationList,
  SlSideNavigationTrigger,
} from '@slotted/angular/side-navigation';

@Component({
  selector: 'app-side-navigation-groups',
  imports: [
    SlBadge,
    SlGlyph,
    SlIcon,
    SlSideNavigation,
    SlSideNavigationCount,
    SlSideNavigationEnd,
    SlSideNavigationGroup,
    SlSideNavigationIcon,
    SlSideNavigationItem,
    SlSideNavigationLabel,
    SlSideNavigationLink,
    SlSideNavigationList,
    SlSideNavigationTrigger,
  ],
  template: `<nav slSideNavigation [expanded]="['orders']">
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
          ><span slSideNavigationLabel>Orders</span><span slSideNavigationCount>128</span>
        </button>
        <ul slSideNavigationGroup>
          <li slSideNavigationItem value="all-orders">
            <a slSideNavigationLink href="#all-orders"
              ><span slSideNavigationLabel>All orders</span></a
            >
          </li>
          <li slSideNavigationItem value="awaiting-pickup">
            <a slSideNavigationLink href="#awaiting-pickup"
              ><span slSideNavigationLabel>Awaiting pickup</span
              ><span slSideNavigationCount>14</span></a
            >
          </li>
          <li slSideNavigationItem value="late">
            <a slSideNavigationLink href="#late"
              ><span slSideNavigationLabel>Late</span
              ><span slSideNavigationEnd><span slBadge tone="danger" size="sm">3</span></span></a
            >
          </li>
          <li slSideNavigationItem value="shipped">
            <a slSideNavigationLink href="#shipped"><span slSideNavigationLabel>Shipped</span></a>
          </li>
        </ul>
      </li>
      <li slSideNavigationItem value="inventory">
        <button slSideNavigationTrigger>
          <span slSideNavigationIcon
            ><span slIcon><svg slGlyph name="file-archive"></svg></span></span
          ><span slSideNavigationLabel>Inventory</span>
        </button>
        <ul slSideNavigationGroup>
          <li slSideNavigationItem value="stock-levels">
            <a slSideNavigationLink href="#stock-levels"
              ><span slSideNavigationLabel>Stock levels</span></a
            >
          </li>
          <li slSideNavigationItem value="transfers">
            <a slSideNavigationLink href="#transfers"
              ><span slSideNavigationLabel>Transfers</span><span slSideNavigationCount>5</span></a
            >
          </li>
          <li slSideNavigationItem value="cycle-counts">
            <a slSideNavigationLink href="#cycle-counts"
              ><span slSideNavigationLabel>Cycle counts</span></a
            >
          </li>
        </ul>
      </li>
    </ul>
  </nav>`,
})
export class SideNavigationGroups {}
