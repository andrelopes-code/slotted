import { Component } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import type { GlyphName } from '@slotted/angular/icon';
import {
  provideTabBarDefaults,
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

@Component({
  selector: 'app-tab-bar-defaults',
  imports: [
    SlGlyph,
    SlIcon,
    SlTabBar,
    SlTabBarIcon,
    SlTabBarItem,
    SlTabBarLabel,
    SlTabBarLink,
    SlTabBarList,
  ],
  providers: [provideTabBarDefaults({ position: 'static', size: 'lg', variant: 'floating' })],
  template: `
    <nav slTabBar aria-label="Northwind" value="orders">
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
  `,
})
export class TabBarDefaultsExample {
  readonly destinations = DESTINATIONS;
}
