import { Component } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import {
  SlSideNavigation,
  SlSideNavigationCount,
  SlSideNavigationIcon,
  SlSideNavigationItem,
  SlSideNavigationLabel,
  SlSideNavigationLink,
  SlSideNavigationList,
} from '@slotted/angular/side-navigation';

@Component({
  selector: 'app-side-navigation-basic',
  imports: [
    SlGlyph,
    SlIcon,
    SlSideNavigation,
    SlSideNavigationCount,
    SlSideNavigationIcon,
    SlSideNavigationItem,
    SlSideNavigationLabel,
    SlSideNavigationLink,
    SlSideNavigationList,
  ],
  template: `<nav slSideNavigation value="orders">
    <ul slSideNavigationList>
      <li slSideNavigationItem value="overview">
        <a slSideNavigationLink href="#overview"
          ><span slSideNavigationIcon
            ><span slIcon><svg slGlyph name="trending-up"></svg></span></span
          ><span slSideNavigationLabel>Overview</span></a
        >
      </li>
      <li slSideNavigationItem value="orders">
        <a slSideNavigationLink href="#orders"
          ><span slSideNavigationIcon
            ><span slIcon><svg slGlyph name="inbox"></svg></span></span
          ><span slSideNavigationLabel>Orders</span><span slSideNavigationCount>128</span></a
        >
      </li>
      <li slSideNavigationItem value="returns">
        <a slSideNavigationLink href="#returns"
          ><span slSideNavigationIcon
            ><span slIcon><svg slGlyph name="rotate-ccw"></svg></span></span
          ><span slSideNavigationLabel>Returns</span><span slSideNavigationCount>7</span></a
        >
      </li>
      <li slSideNavigationItem value="customers">
        <a slSideNavigationLink href="#customers"
          ><span slSideNavigationIcon
            ><span slIcon><svg slGlyph name="person"></svg></span></span
          ><span slSideNavigationLabel>Customers</span></a
        >
      </li>
      <li slSideNavigationItem value="reports">
        <a slSideNavigationLink href="#reports"
          ><span slSideNavigationIcon
            ><span slIcon><svg slGlyph name="file-spreadsheet"></svg></span></span
          ><span slSideNavigationLabel>Reports</span></a
        >
      </li>
    </ul>
  </nav>`,
})
export class SideNavigationBasic {}
