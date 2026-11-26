import { Component } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlInline } from '@slotted/angular/inline';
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
  selector: 'app-side-navigation-size',
  imports: [
    SlGlyph,
    SlIcon,
    SlInline,
    SlSideNavigation,
    SlSideNavigationCount,
    SlSideNavigationIcon,
    SlSideNavigationItem,
    SlSideNavigationLabel,
    SlSideNavigationLink,
    SlSideNavigationList,
  ],
  template: `<div slInline [gap]="8">
    <nav slSideNavigation size="sm" aria-label="Small" value="orders">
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
        <li slSideNavigationItem value="customers">
          <a slSideNavigationLink href="#customers"
            ><span slSideNavigationIcon
              ><span slIcon><svg slGlyph name="person"></svg></span></span
            ><span slSideNavigationLabel>Customers</span></a
          >
        </li>
      </ul>
    </nav>
    <nav slSideNavigation size="md" aria-label="Medium" value="orders">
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
        <li slSideNavigationItem value="customers">
          <a slSideNavigationLink href="#customers"
            ><span slSideNavigationIcon
              ><span slIcon><svg slGlyph name="person"></svg></span></span
            ><span slSideNavigationLabel>Customers</span></a
          >
        </li>
      </ul>
    </nav>
    <nav slSideNavigation size="lg" aria-label="Large" value="orders">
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
        <li slSideNavigationItem value="customers">
          <a slSideNavigationLink href="#customers"
            ><span slSideNavigationIcon
              ><span slIcon><svg slGlyph name="person"></svg></span></span
            ><span slSideNavigationLabel>Customers</span></a
          >
        </li>
      </ul>
    </nav>
  </div>`,
})
export class SideNavigationSize {}
