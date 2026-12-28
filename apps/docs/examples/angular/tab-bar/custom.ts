import { Component } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import type { GlyphName } from '@slotted/angular/icon';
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

/* The page's ink as the ground, a taller bar, and a square mark around a larger icon. */
const STYLE = {
  '--slotted-tab-bar-background': 'var(--slotted-surface-inverse)',
  '--slotted-tab-bar-border-color': 'transparent',
  '--slotted-tab-bar-color': 'color-mix(in oklab, var(--slotted-text-inverse) 70%, transparent)',
  '--slotted-tab-bar-hover-color': 'var(--slotted-text-inverse)',
  '--slotted-tab-bar-hover-background':
    'color-mix(in oklab, var(--slotted-text-inverse) 12%, transparent)',
  '--slotted-tab-bar-current-color': 'var(--slotted-text-inverse)',
  '--slotted-tab-bar-current-background':
    'color-mix(in oklab, var(--slotted-text-inverse) 20%, transparent)',
  '--slotted-tab-bar-indicator-radius': 'var(--slotted-radius-md)',
  '--slotted-tab-bar-icon-size': '24px',
  '--slotted-tab-bar-min-block-size': '76px',
};

@Component({
  selector: 'app-tab-bar-custom',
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
  template: `
    <nav slTabBar aria-label="Northwind" position="static" value="orders" [style]="style">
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
export class TabBarCustom {
  readonly destinations = DESTINATIONS;
  readonly style = STYLE;
}
