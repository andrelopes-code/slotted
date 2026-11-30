import { Component, signal } from '@angular/core';
import {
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
  selector: 'app-app-shell-reasons',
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
    SlSideNavigation,
    SlSideNavigationIcon,
    SlSideNavigationItem,
    SlSideNavigationLabel,
    SlSideNavigationLink,
    SlSideNavigationList,
    SlStack,
    SlText,
  ],
  template: `<div
    slAppShell
    navMode="overlay"
    [(navOpen)]="open"
    (navOpenChangeRequest)="reason.set($event.reason)"
  >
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
            <h1 slHeading size="md">Orders</h1>
            <p slText tone="muted">128 open orders, 14 awaiting payment.</p>
            <p slText size="sm">Last request: {{ reason() }}</p>
          </div>
        </div>
      </div>
    </main>
  </div>`,
})
export class AppShellReasonsExample {
  protected readonly open = signal(false);
  protected readonly reason = signal('none yet');
}
