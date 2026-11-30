import { Component, signal } from '@angular/core';
import {
  type AppShellCanvas,
  type AppShellPrimary,
  type AppShellSeparation,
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
  selector: 'app-app-shell-arrangement',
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
  template: `<div slAppShell [canvas]="canvas()" [primary]="primary()" [separation]="separation()">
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
          </div>
          <div
            slSegmentedControl
            aria-label="Primary region"
            [value]="primary()"
            (valueChange)="setPrimary($event)"
          >
            <label slSegment value="banner">Banner</label><label slSegment value="nav">Nav</label
            ><label slSegment value="main">Main</label>
          </div>
          <div
            slSegmentedControl
            aria-label="Canvas"
            [value]="canvas()"
            (valueChange)="setCanvas($event)"
          >
            <label slSegment value="inset">Inset</label><label slSegment value="flush">Flush</label
            ><label slSegment value="floating">Floating</label
            ><label slSegment value="panel">Panel</label>
          </div>
          <div
            slSegmentedControl
            aria-label="Separation"
            [value]="separation()"
            (valueChange)="setSeparation($event)"
          >
            <label slSegment value="rule">Rule</label><label slSegment value="tone">Tone</label>
          </div>
        </div>
      </div>
    </main>
  </div>`,
})
export class AppShellArrangementExample {
  protected readonly primary = signal<AppShellPrimary>('banner');
  protected readonly canvas = signal<AppShellCanvas>('flush');
  protected readonly separation = signal<AppShellSeparation>('rule');

  protected setPrimary(request: { value: string | undefined }) {
    this.primary.set(request.value as AppShellPrimary);
  }

  protected setCanvas(request: { value: string | undefined }) {
    this.canvas.set(request.value as AppShellCanvas);
  }

  protected setSeparation(request: { value: string | undefined }) {
    this.separation.set(request.value as AppShellSeparation);
  }
}
