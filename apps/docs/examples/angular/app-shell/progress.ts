import { Component, signal } from '@angular/core';
import {
  SlAppShell,
  SlAppShellBanner,
  SlAppShellBrand,
  SlAppShellMain,
  SlAppShellNav,
  SlAppShellNavBody,
  SlAppShellNavToggle,
  SlAppShellProgress,
} from '@slotted/angular/app-shell';
import { SlButton } from '@slotted/angular/button';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlInline } from '@slotted/angular/inline';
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
  selector: 'app-app-shell-progress',
  imports: [
    SlAppShell,
    SlAppShellBanner,
    SlAppShellBrand,
    SlAppShellMain,
    SlAppShellNav,
    SlAppShellNavBody,
    SlAppShellNavToggle,
    SlAppShellProgress,
    SlButton,
    SlGlyph,
    SlHeading,
    SlIcon,
    SlInline,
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
  template: `<div slAppShell>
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
            <div slInline [gap]="2"><button slButton (click)="refresh()">Open reports</button></div>
          </div>
        </div>
      </div>
    </main>
    <div slAppShellProgress [loading]="loading()"></div>
  </div>`,
})
export class AppShellProgressExample {
  protected readonly loading = signal(false);

  protected refresh() {
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 2500);
  }
}
