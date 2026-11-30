import { Component } from '@angular/core';
import {
  SlAppShell,
  SlAppShellBanner,
  SlAppShellBrand,
  SlAppShellMain,
  SlAppShellNav,
  SlAppShellNavToggle,
} from '@slotted/angular/app-shell';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlPage, SlPageBody } from '@slotted/angular/page';
import {
  SlSideNavigation,
  SlSideNavigationCount,
  SlSideNavigationGroup,
  SlSideNavigationIcon,
  SlSideNavigationItem,
  SlSideNavigationLabel,
  SlSideNavigationLink,
  SlSideNavigationList,
  SlSideNavigationSection,
  SlSideNavigationSectionLabel,
  SlSideNavigationTrigger,
} from '@slotted/angular/side-navigation';

@Component({
  selector: 'app-side-navigation-shell',
  imports: [
    SlAppShell,
    SlAppShellBanner,
    SlAppShellBrand,
    SlAppShellMain,
    SlAppShellNav,
    SlAppShellNavToggle,
    SlGlyph,
    SlIcon,
    SlPage,
    SlPageBody,
    SlSideNavigation,
    SlSideNavigationCount,
    SlSideNavigationGroup,
    SlSideNavigationIcon,
    SlSideNavigationItem,
    SlSideNavigationLabel,
    SlSideNavigationLink,
    SlSideNavigationList,
    SlSideNavigationSection,
    SlSideNavigationSectionLabel,
    SlSideNavigationTrigger,
  ],
  template: `<div slAppShell>
    <header slAppShellBanner>
      <button slAppShellNavToggle></button><span slAppShellBrand>Northwind</span>
    </header>
    <nav slAppShellNav>
      <div slSideNavigation value="orders" [expanded]="['shipments']">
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
              <button slSideNavigationTrigger>
                <span slSideNavigationIcon
                  ><span slIcon><svg slGlyph name="calendar"></svg></span></span
                ><span slSideNavigationLabel>Shipments</span>
              </button>
              <ul slSideNavigationGroup>
                <li slSideNavigationItem value="late">
                  <a slSideNavigationLink href="#late"><span slSideNavigationLabel>Late</span></a>
                </li>
                <li slSideNavigationItem value="delivered">
                  <a slSideNavigationLink href="#delivered"
                    ><span slSideNavigationLabel>Delivered</span></a
                  >
                </li>
              </ul>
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
          </ul>
        </div>
      </div>
    </nav>
    <main slAppShellMain>
      <div slPage ground="surface" landmark="none">
        <div slPageBody>
          <h1>Orders</h1>
        </div>
      </div>
    </main>
  </div>`,
})
export class SideNavigationShell {}
