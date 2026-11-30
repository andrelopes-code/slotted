import { Component, signal } from '@angular/core';
import {
  type AppShellNavSide,
  type AppShellSize,
  SlAppShell,
  SlAppShellAside,
  SlAppShellAsideBody,
  SlAppShellAsideHeader,
  SlAppShellAsideToggle,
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
  selector: 'app-app-shell-sides',
  imports: [
    SlAppShell,
    SlAppShellAside,
    SlAppShellAsideBody,
    SlAppShellAsideHeader,
    SlAppShellAsideToggle,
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
  template: `<div slAppShell [asideSize]="asideSize()" [navSide]="navSide()" [navSize]="navSize()">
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
            <h1 slHeading size="md">Shipments</h1>
            <p slText tone="muted">23 in transit, 4 late.</p>
          </div>
          <div
            slSegmentedControl
            aria-label="Navigation side"
            [value]="navSide()"
            (valueChange)="setNavSide($event)"
          >
            <label slSegment value="start">Start</label><label slSegment value="end">End</label>
          </div>
          <div
            slSegmentedControl
            aria-label="Navigation size"
            [value]="navSize()"
            (valueChange)="setNavSize($event)"
          >
            <label slSegment value="sm">SM</label><label slSegment value="md">MD</label
            ><label slSegment value="lg">LG</label>
          </div>
          <div
            slSegmentedControl
            aria-label="Pane size"
            [value]="asideSize()"
            (valueChange)="setAsideSize($event)"
          >
            <label slSegment value="sm">SM</label><label slSegment value="md">MD</label
            ><label slSegment value="lg">LG</label>
          </div>
        </div>
      </div>
    </main>
    <aside slAppShellAside>
      <div slAppShellAsideHeader>
        <span>Shipment SH-3102</span><button slAppShellAsideToggle></button>
      </div>
      <div slAppShellAsideBody>
        <p slText>18 pallets from Rotterdam to Lyon, due Thursday.</p>
      </div>
    </aside>
  </div>`,
})
export class AppShellSidesExample {
  protected readonly navSide = signal<AppShellNavSide>('start');
  protected readonly navSize = signal<AppShellSize>('md');
  protected readonly asideSize = signal<AppShellSize>('md');

  protected setNavSide(request: { value: string | undefined }) {
    this.navSide.set(request.value as AppShellNavSide);
  }

  protected setNavSize(request: { value: string | undefined }) {
    this.navSize.set(request.value as AppShellSize);
  }

  protected setAsideSize(request: { value: string | undefined }) {
    this.asideSize.set(request.value as AppShellSize);
  }
}
