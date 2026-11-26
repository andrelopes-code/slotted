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
  SlSideNavigationTrigger,
} from '@slotted/angular/side-navigation';

@Component({
  selector: 'app-side-navigation-hybrid',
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
    SlSideNavigationTrigger,
  ],
  template: `<nav slSideNavigation value="sales-summary" [expanded]="['reports', 'margin']">
    <ul slSideNavigationList>
      <li slSideNavigationItem value="overview">
        <a slSideNavigationLink href="#overview"
          ><span slSideNavigationIcon
            ><span slIcon><svg slGlyph name="trending-up"></svg></span></span
          ><span slSideNavigationLabel>Overview</span></a
        >
      </li>
      <li slSideNavigationItem value="reports">
        <a slSideNavigationLink href="#reports"
          ><span slSideNavigationIcon
            ><span slIcon><svg slGlyph name="file-spreadsheet"></svg></span></span
          ><span slSideNavigationLabel>Reports</span></a
        ><button slSideNavigationTrigger></button>
        <ul slSideNavigationGroup>
          <li slSideNavigationItem value="sales-summary">
            <a slSideNavigationLink href="#sales-summary"
              ><span slSideNavigationLabel>Sales summary</span></a
            >
          </li>
          <li slSideNavigationItem value="margin">
            <a slSideNavigationLink href="#margin"
              ><span slSideNavigationLabel>Margin analysis</span></a
            ><button slSideNavigationTrigger></button>
            <ul slSideNavigationGroup>
              <li slSideNavigationItem value="margin-by-product">
                <a slSideNavigationLink href="#margin-by-product"
                  ><span slSideNavigationLabel>By product</span></a
                >
              </li>
              <li slSideNavigationItem value="margin-by-region">
                <a slSideNavigationLink href="#margin-by-region"
                  ><span slSideNavigationLabel>By region</span></a
                >
              </li>
              <li slSideNavigationItem value="margin-by-carrier">
                <a slSideNavigationLink href="#margin-by-carrier"
                  ><span slSideNavigationLabel>By carrier</span></a
                ><button slSideNavigationTrigger></button>
                <ul slSideNavigationGroup>
                  <li slSideNavigationItem value="carrier-ground">
                    <a slSideNavigationLink href="#carrier-ground"
                      ><span slSideNavigationLabel>Ground</span></a
                    >
                  </li>
                  <li slSideNavigationItem value="carrier-air">
                    <a slSideNavigationLink href="#carrier-air"
                      ><span slSideNavigationLabel>Air freight</span></a
                    >
                  </li>
                </ul>
              </li>
            </ul>
          </li>
          <li slSideNavigationItem value="forecast">
            <a slSideNavigationLink href="#forecast"
              ><span slSideNavigationLabel>Demand forecast</span></a
            >
          </li>
        </ul>
      </li>
    </ul>
  </nav>`,
})
export class SideNavigationHybrid {}
