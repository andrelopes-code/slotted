import { Component } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import type { GlyphName } from '@slotted/angular/icon';
import { SlStack } from '@slotted/angular/stack';
import {
  SlTabBar,
  SlTabBarBadge,
  SlTabBarIcon,
  SlTabBarItem,
  SlTabBarLabel,
  SlTabBarLink,
  SlTabBarList,
} from '@slotted/angular/tab-bar';
import type { TabBarVariant } from '@slotted/angular/tab-bar';
import { SlVisuallyHidden } from '@slotted/angular/visually-hidden';

const VARIANTS: TabBarVariant[] = ['band', 'floating'];
const DESTINATIONS: { value: string; label: string; glyph: GlyphName }[] = [
  { value: 'overview', label: 'Overview', glyph: 'trending-up' },
  { value: 'orders', label: 'Orders', glyph: 'inbox' },
  { value: 'deliveries', label: 'Deliveries', glyph: 'calendar' },
  { value: 'alerts', label: 'Alerts', glyph: 'bell' },
];

@Component({
  selector: 'app-tab-bar-wide',
  imports: [
    SlGlyph,
    SlIcon,
    SlStack,
    SlTabBar,
    SlTabBarBadge,
    SlTabBarIcon,
    SlTabBarItem,
    SlTabBarLabel,
    SlTabBarLink,
    SlTabBarList,
    SlVisuallyHidden,
  ],
  template: `
    <div slStack [gap]="8">
      @for (variant of variants; track variant) {
        <nav
          slTabBar
          [aria-label]="variant + ' from 600 pixels'"
          position="static"
          [variant]="variant"
          value="orders"
        >
          <ul slTabBarList>
            @for (item of destinations; track item.value) {
              <li slTabBarItem [value]="item.value">
                <a slTabBarLink [href]="'#' + item.value">
                  <span slTabBarIcon>
                    <span slIcon><svg slGlyph [name]="item.glyph"></svg></span>
                  </span>
                  <span slTabBarLabel>{{ item.label }}</span>
                  @if (item.value === 'deliveries') {
                    <span slTabBarBadge [count]="12"><span slVisuallyHidden>late</span></span>
                  }
                </a>
              </li>
            }
          </ul>
        </nav>
      }
    </div>
  `,
})
export class TabBarWide {
  readonly variants = VARIANTS;
  readonly destinations = DESTINATIONS;
}
