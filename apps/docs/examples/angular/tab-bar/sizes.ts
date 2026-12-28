import { Component } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import type { GlyphName } from '@slotted/angular/icon';
import { SlStack } from '@slotted/angular/stack';
import {
  SlTabBar,
  SlTabBarIcon,
  SlTabBarItem,
  SlTabBarLabel,
  SlTabBarLink,
  SlTabBarList,
} from '@slotted/angular/tab-bar';
import type { TabBarSize } from '@slotted/angular/tab-bar';

const SIZES: TabBarSize[] = ['sm', 'md', 'lg'];
const DESTINATIONS: { value: string; label: string; glyph: GlyphName }[] = [
  { value: 'overview', label: 'Overview', glyph: 'trending-up' },
  { value: 'orders', label: 'Orders', glyph: 'inbox' },
  { value: 'deliveries', label: 'Deliveries', glyph: 'calendar' },
  { value: 'alerts', label: 'Alerts', glyph: 'bell' },
];

@Component({
  selector: 'app-tab-bar-sizes',
  imports: [
    SlGlyph,
    SlIcon,
    SlStack,
    SlTabBar,
    SlTabBarIcon,
    SlTabBarItem,
    SlTabBarLabel,
    SlTabBarLink,
    SlTabBarList,
  ],
  template: `
    <div slStack [gap]="8">
      @for (size of sizes; track size) {
        <nav slTabBar [aria-label]="'Size ' + size" position="static" [size]="size" value="orders">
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
      }
    </div>
  `,
})
export class TabBarSizes {
  readonly sizes = SIZES;
  readonly destinations = DESTINATIONS;
}
