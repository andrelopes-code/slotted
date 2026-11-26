import { Component } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import {
  SlSideNavigation,
  SlSideNavigationGroup,
  SlSideNavigationIcon,
  SlSideNavigationItem,
  SlSideNavigationLabel,
  SlSideNavigationLink,
  SlSideNavigationList,
  SlSideNavigationSkeleton,
  SlSideNavigationTrigger,
} from '@slotted/angular/side-navigation';

@Component({
  selector: 'app-side-navigation-loading',
  imports: [
    SlGlyph,
    SlIcon,
    SlSideNavigation,
    SlSideNavigationGroup,
    SlSideNavigationIcon,
    SlSideNavigationItem,
    SlSideNavigationLabel,
    SlSideNavigationLink,
    SlSideNavigationList,
    SlSideNavigationSkeleton,
    SlSideNavigationTrigger,
  ],
  template: `<nav slSideNavigation aria-busy="true" value="overview" [expanded]="['orders']">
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
        <ul slSideNavigationGroup aria-busy="true">
          <li slSideNavigationSkeleton labelSize="50%"></li>
          <li slSideNavigationSkeleton labelSize="65%"></li>
        </ul>
      </li>
      <li slSideNavigationSkeleton labelSize="55%"></li>
      <li slSideNavigationSkeleton labelSize="70%"></li>
      <li slSideNavigationSkeleton labelSize="45%"></li>
    </ul>
  </nav>`,
})
export class SideNavigationLoading {}
