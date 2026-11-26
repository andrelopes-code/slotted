import { Component } from '@angular/core';
import { SlBadge } from '@slotted/angular/badge';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlInline } from '@slotted/angular/inline';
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
  selector: 'app-side-navigation-compact',
  imports: [
    SlBadge,
    SlGlyph,
    SlIcon,
    SlInline,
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
  template: `<div slInline [gap]="8">
    <nav slSideNavigation mode="compact" value="orders" aria-label="Rail">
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
            ><span slSideNavigationLabel>Returns</span
            ><span slSideNavigationEnd><span slBadge tone="warning" size="sm">7</span></span></a
          >
        </li>
        <li slSideNavigationItem value="reports">
          <button slSideNavigationTrigger>
            <span slSideNavigationIcon
              ><span slIcon><svg slGlyph name="file-spreadsheet"></svg></span></span
            ><span slSideNavigationLabel>Reports</span>
          </button>
          <ul slSideNavigationGroup>
            <li slSideNavigationItem value="sales-summary">
              <a slSideNavigationLink href="#sales-summary"
                ><span slSideNavigationLabel>Sales summary</span></a
              >
            </li>
            <li slSideNavigationItem value="margin-analysis">
              <a slSideNavigationLink href="#margin-analysis"
                ><span slSideNavigationLabel>Margin analysis</span></a
              >
            </li>
          </ul>
        </li>
      </ul>
    </nav>
    <nav slSideNavigation mode="expanded" value="orders" aria-label="Labelled column">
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
            ><span slSideNavigationLabel>Returns</span
            ><span slSideNavigationEnd><span slBadge tone="warning" size="sm">7</span></span></a
          >
        </li>
        <li slSideNavigationItem value="reports">
          <button slSideNavigationTrigger>
            <span slSideNavigationIcon
              ><span slIcon><svg slGlyph name="file-spreadsheet"></svg></span></span
            ><span slSideNavigationLabel>Reports</span>
          </button>
          <ul slSideNavigationGroup>
            <li slSideNavigationItem value="sales-summary">
              <a slSideNavigationLink href="#sales-summary"
                ><span slSideNavigationLabel>Sales summary</span></a
              >
            </li>
            <li slSideNavigationItem value="margin-analysis">
              <a slSideNavigationLink href="#margin-analysis"
                ><span slSideNavigationLabel>Margin analysis</span></a
              >
            </li>
          </ul>
        </li>
      </ul>
    </nav>
  </div>`,
})
export class SideNavigationCompact {}
