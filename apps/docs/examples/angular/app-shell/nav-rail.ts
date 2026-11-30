import { Component, signal } from '@angular/core';
import {
  SlAppShell,
  SlAppShellBanner,
  SlAppShellBrand,
  SlAppShellMain,
  SlAppShellNav,
  SlAppShellNavBody,
  SlAppShellNavHeader,
  SlAppShellNavRail,
  SlAppShellNavToggle,
} from '@slotted/angular/app-shell';
import { SlIconButton } from '@slotted/angular/button';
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
  selector: 'app-app-shell-nav-rail',
  imports: [
    SlAppShell,
    SlAppShellBanner,
    SlAppShellBrand,
    SlAppShellMain,
    SlAppShellNav,
    SlAppShellNavBody,
    SlAppShellNavHeader,
    SlAppShellNavRail,
    SlAppShellNavToggle,
    SlGlyph,
    SlHeading,
    SlIcon,
    SlIconButton,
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
  template: `<div slAppShell primary="main">
    <header slAppShellBanner>
      <div slAppShellBrand><button slAppShellNavToggle></button><span>Northwind</span></div>
    </header>
    <nav slAppShellNav>
      <div slAppShellNavRail aria-label="Modules">
        <button
          slIconButton
          aria-label="Sales"
          [attr.aria-current]="active() === 'sales' ? 'true' : null"
          (click)="active.set('sales')"
          tone="secondary"
          [variant]="active() === 'sales' ? 'solid' : 'ghost'"
        >
          <svg slGlyph name="inbox"></svg></button
        ><button
          slIconButton
          aria-label="Warehouse"
          [attr.aria-current]="active() === 'warehouse' ? 'true' : null"
          (click)="active.set('warehouse')"
          tone="secondary"
          [variant]="active() === 'warehouse' ? 'solid' : 'ghost'"
        >
          <svg slGlyph name="calendar"></svg></button
        ><button
          slIconButton
          aria-label="Finance"
          [attr.aria-current]="active() === 'finance' ? 'true' : null"
          (click)="active.set('finance')"
          tone="secondary"
          [variant]="active() === 'finance' ? 'solid' : 'ghost'"
        >
          <svg slGlyph name="trending-up"></svg></button
        ><button slAppShellNavToggle></button>
      </div>
      <div slAppShellNavHeader>{{ titles[active()] }}</div>
      <div slAppShellNavBody>
        @if (active() === 'sales') {
          <div slSideNavigation value="orders">
            <ul slSideNavigationList>
              <li slSideNavigationItem value="orders">
                <a slSideNavigationLink href="#orders"
                  ><span slSideNavigationIcon
                    ><span slIcon><svg slGlyph name="inbox"></svg></span></span
                  ><span slSideNavigationLabel>Orders</span></a
                >
              </li>
              <li slSideNavigationItem value="quotes">
                <a slSideNavigationLink href="#quotes"
                  ><span slSideNavigationIcon
                    ><span slIcon><svg slGlyph name="file-text"></svg></span></span
                  ><span slSideNavigationLabel>Quotes</span></a
                >
              </li>
            </ul>
          </div>
        }
        @if (active() === 'warehouse') {
          <div slSideNavigation value="shipments">
            <ul slSideNavigationList>
              <li slSideNavigationItem value="shipments">
                <a slSideNavigationLink href="#shipments"
                  ><span slSideNavigationIcon
                    ><span slIcon><svg slGlyph name="calendar"></svg></span></span
                  ><span slSideNavigationLabel>Shipments</span></a
                >
              </li>
              <li slSideNavigationItem value="counts">
                <a slSideNavigationLink href="#counts"
                  ><span slSideNavigationIcon
                    ><span slIcon><svg slGlyph name="clock"></svg></span></span
                  ><span slSideNavigationLabel>Cycle counts</span></a
                >
              </li>
            </ul>
          </div>
        }
        @if (active() === 'finance') {
          <div slSideNavigation value="invoices">
            <ul slSideNavigationList>
              <li slSideNavigationItem value="invoices">
                <a slSideNavigationLink href="#invoices"
                  ><span slSideNavigationIcon
                    ><span slIcon><svg slGlyph name="file-spreadsheet"></svg></span></span
                  ><span slSideNavigationLabel>Invoices</span></a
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
        }
      </div>
    </nav>
    <main slAppShellMain>
      <div slPage ground="surface" landmark="none">
        <div slPageBody>
          <div slStack [gap]="2">
            <h1 slHeading size="md">Orders</h1>
            <p slText tone="muted">128 open orders, 14 awaiting payment.</p>
          </div>
        </div>
      </div>
    </main>
  </div>`,
})
export class AppShellNavRailExample {
  protected readonly active = signal('sales');
  protected readonly titles: Record<string, string> = {
    sales: 'Sales',
    warehouse: 'Warehouse',
    finance: 'Finance',
  };
}
