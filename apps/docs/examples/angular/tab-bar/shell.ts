import { Component, signal } from '@angular/core';
import {
  SlAppShell,
  SlAppShellBanner,
  SlAppShellBrand,
  SlAppShellMain,
  SlAppShellNav,
  SlAppShellNavBody,
} from '@slotted/angular/app-shell';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import type { GlyphName } from '@slotted/angular/icon';
import { SlList } from '@slotted/angular/list';
import {
  SlListItem,
  SlListItemBody,
  SlListItemContent,
  SlListItemDescription,
  SlListItemEnd,
  SlListItemLabel,
} from '@slotted/angular/list-item';
import { SlPage, SlPageBody } from '@slotted/angular/page';
import {
  SlSideNavigation,
  SlSideNavigationIcon,
  SlSideNavigationItem,
  SlSideNavigationLabel,
  SlSideNavigationLink,
  SlSideNavigationList,
} from '@slotted/angular/side-navigation';
import {
  SlTabBar,
  SlTabBarIcon,
  SlTabBarItem,
  SlTabBarLabel,
  SlTabBarLink,
  SlTabBarList,
} from '@slotted/angular/tab-bar';

const DESTINATIONS: { value: string; label: string; glyph: GlyphName }[] = [
  { value: 'overview', label: 'Overview', glyph: 'trending-up' },
  { value: 'orders', label: 'Orders', glyph: 'inbox' },
  { value: 'deliveries', label: 'Deliveries', glyph: 'calendar' },
  { value: 'alerts', label: 'Alerts', glyph: 'bell' },
];
const CUSTOMERS = ['Lumen Bakery', 'Field & Pine', 'Orbit Bikes', 'Marlow Coffee'];

@Component({
  selector: 'app-tab-bar-shell',
  imports: [
    SlAppShell,
    SlAppShellBanner,
    SlAppShellBrand,
    SlAppShellMain,
    SlAppShellNav,
    SlAppShellNavBody,
    SlGlyph,
    SlIcon,
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemEnd,
    SlListItemLabel,
    SlPage,
    SlPageBody,
    SlSideNavigation,
    SlSideNavigationIcon,
    SlSideNavigationItem,
    SlSideNavigationLabel,
    SlSideNavigationLink,
    SlSideNavigationList,
    SlTabBar,
    SlTabBarIcon,
    SlTabBarItem,
    SlTabBarLabel,
    SlTabBarLink,
    SlTabBarList,
  ],
  template: `
    <div slAppShell>
      <header slAppShellBanner>
        <div slAppShellBrand>Northwind</div>
      </header>

      <nav slAppShellNav>
        <div slAppShellNavBody>
          <div slSideNavigation [(value)]="section">
            <ul slSideNavigationList>
              @for (item of destinations; track item.value) {
                <li slSideNavigationItem [value]="item.value">
                  <a slSideNavigationLink [href]="'#' + item.value">
                    <span slSideNavigationIcon>
                      <span slIcon><svg slGlyph [name]="item.glyph"></svg></span>
                    </span>
                    <span slSideNavigationLabel>{{ item.label }}</span>
                  </a>
                </li>
              }
            </ul>
          </div>
        </div>
      </nav>

      <main slAppShellMain>
        <div slPage landmark="none">
          <div slPageBody>
            <ul slList aria-label="Orders" variant="ruled">
              @for (order of orders; track order.id) {
                <li slListItem>
                  <div slListItemContent>
                    <div slListItemBody>
                      <span slListItemLabel>{{ order.customer }}</span>
                      <span slListItemDescription>{{ order.id }}</span>
                    </div>
                    <div slListItemEnd>{{ order.lines }} lines</div>
                  </div>
                </li>
              }
            </ul>
          </div>
        </div>
      </main>

      <nav slTabBar aria-label="Northwind" [(value)]="section">
        <ul slTabBarList>
          @for (item of destinations; track item.value) {
            <li slTabBarItem [value]="item.value">
              <a slTabBarLink [href]="'#' + item.value">
                <span slTabBarIcon>
                  <span slIcon><svg slGlyph [name]="item.glyph"></svg></span>
                </span>
                <span slTabBarLabel>{{ item.label }}</span>
              </a>
            </li>
          }
        </ul>
      </nav>
    </div>
  `,
})
export class TabBarInAShell {
  readonly section = signal<string | null>('orders');
  readonly destinations = DESTINATIONS;
  readonly orders = Array.from({ length: 20 }, (_, index) => ({
    id: `NW-${20418 + index * 13}`,
    customer: CUSTOMERS[index % CUSTOMERS.length],
    lines: 3 + ((index * 7) % 24),
  }));
}
