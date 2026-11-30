import { Component, signal } from '@angular/core';
import {
  type AppShellCollapsedTo,
  SlAppShell,
  SlAppShellBanner,
  SlAppShellBrand,
  SlAppShellMain,
  SlAppShellNav,
  SlAppShellNavBody,
  SlAppShellNavToggle,
} from '@slotted/angular/app-shell';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlPage, SlPageBody } from '@slotted/angular/page';
import { SlSegment, SlSegmentedControl } from '@slotted/angular/segmented-control';
import {
  SlSideNavigation,
  SlSideNavigationIcon,
  SlSideNavigationItem,
  SlSideNavigationLabel,
  SlSideNavigationLink,
  SlSideNavigationList,
} from '@slotted/angular/side-navigation';
import { SlStack } from '@slotted/angular/stack';
import { SlHeading, SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-app-shell-rail',
  imports: [
    SlAppShell,
    SlAppShellBanner,
    SlAppShellBrand,
    SlAppShellMain,
    SlAppShellNav,
    SlAppShellNavBody,
    SlAppShellNavToggle,
    SlGlyph,
    SlHeading,
    SlIcon,
    SlPage,
    SlPageBody,
    SlSegment,
    SlSegmentedControl,
    SlSideNavigation,
    SlSideNavigationIcon,
    SlSideNavigationItem,
    SlSideNavigationLabel,
    SlSideNavigationLink,
    SlSideNavigationList,
    SlStack,
    SlText,
  ],
  template: `<div slAppShell [collapsedTo]="collapsedTo()" [navOpen]="false">
    <header slAppShellBanner>
      <div slAppShellBrand><button slAppShellNavToggle></button><span>Northwind</span></div>
    </header>
    <nav slAppShellNav>
      <div slAppShellNavBody>
        <div slSideNavigation value="orders">
          <ul slSideNavigationList>
            <li slSideNavigationItem value="orders">
              <a slSideNavigationLink href="#orders"
                ><span slSideNavigationIcon
                  ><span slIcon><svg slGlyph name="inbox"></svg></span></span
                ><span slSideNavigationLabel>Orders</span></a
              >
            </li>
            <li slSideNavigationItem value="shipments">
              <a slSideNavigationLink href="#shipments"
                ><span slSideNavigationIcon
                  ><span slIcon><svg slGlyph name="calendar"></svg></span></span
                ><span slSideNavigationLabel>Shipments</span></a
              >
            </li>
            <li slSideNavigationItem value="reports">
              <a slSideNavigationLink href="#reports"
                ><span slSideNavigationIcon
                  ><span slIcon><svg slGlyph name="trending-up"></svg></span></span
                ><span slSideNavigationLabel>Reports</span></a
              >
            </li>
          </ul>
        </div>
      </div>
    </nav>
    <main slAppShellMain>
      <div slPage ground="surface" landmark="none">
        <div slPageBody>
          <div slStack [gap]="2">
            <h1 slHeading size="md">Reports</h1>
            <p slText tone="muted">Margin by warehouse, updated at 06:00.</p>
          </div>
          <div
            slSegmentedControl
            aria-label="Closed navigation"
            [value]="collapsedTo()"
            (valueChange)="setCollapsedTo($event)"
          >
            <label slSegment value="rail">Rail</label><label slSegment value="hidden">Hidden</label>
          </div>
        </div>
      </div>
    </main>
  </div>`,
})
export class AppShellRailExample {
  protected readonly collapsedTo = signal<AppShellCollapsedTo>('rail');

  protected setCollapsedTo(request: { value: string | undefined }) {
    this.collapsedTo.set(request.value as AppShellCollapsedTo);
  }
}
