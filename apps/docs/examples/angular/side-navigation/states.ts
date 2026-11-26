import { Component } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import {
  SlSideNavigation,
  SlSideNavigationDescription,
  SlSideNavigationGroup,
  SlSideNavigationIcon,
  SlSideNavigationItem,
  SlSideNavigationLabel,
  SlSideNavigationLink,
  SlSideNavigationList,
  SlSideNavigationTrigger,
} from '@slotted/angular/side-navigation';

@Component({
  selector: 'app-side-navigation-states',
  imports: [
    SlGlyph,
    SlIcon,
    SlSideNavigation,
    SlSideNavigationDescription,
    SlSideNavigationGroup,
    SlSideNavigationIcon,
    SlSideNavigationItem,
    SlSideNavigationLabel,
    SlSideNavigationLink,
    SlSideNavigationList,
    SlSideNavigationTrigger,
  ],
  template: `<nav slSideNavigation value="late" [expanded]="['orders']">
    <ul slSideNavigationList>
      <li slSideNavigationItem value="overview">
        <a slSideNavigationLink href="#overview"
          ><span slSideNavigationIcon
            ><span slIcon><svg slGlyph name="trending-up"></svg></span></span
          ><span slSideNavigationLabel>Overview</span
          ><span slSideNavigationDescription>Today at all warehouses</span></a
        >
      </li>
      <li slSideNavigationItem value="orders">
        <button slSideNavigationTrigger>
          <span slSideNavigationIcon
            ><span slIcon><svg slGlyph name="inbox"></svg></span></span
          ><span slSideNavigationLabel>Orders</span>
        </button>
        <ul slSideNavigationGroup>
          <li slSideNavigationItem value="late">
            <a slSideNavigationLink href="#late"><span slSideNavigationLabel>Late</span></a>
          </li>
          <li slSideNavigationItem value="shipped">
            <a slSideNavigationLink href="#shipped"><span slSideNavigationLabel>Shipped</span></a>
          </li>
        </ul>
      </li>
      <li slSideNavigationItem value="billing" disabled>
        <a slSideNavigationLink href="#billing"
          ><span slSideNavigationIcon
            ><span slIcon><svg slGlyph name="file-text"></svg></span></span
          ><span slSideNavigationLabel>Billing</span
          ><span slSideNavigationDescription>Available on the Team plan</span></a
        >
      </li>
      <li slSideNavigationItem value="integrations" disabled>
        <button slSideNavigationTrigger>
          <span slSideNavigationIcon
            ><span slIcon><svg slGlyph name="pin"></svg></span></span
          ><span slSideNavigationLabel>Integrations</span>
        </button>
        <ul slSideNavigationGroup>
          <li slSideNavigationItem value="carriers">
            <a slSideNavigationLink href="#carriers"><span slSideNavigationLabel>Carriers</span></a>
          </li>
        </ul>
      </li>
    </ul>
  </nav>`,
})
export class SideNavigationStates {}
