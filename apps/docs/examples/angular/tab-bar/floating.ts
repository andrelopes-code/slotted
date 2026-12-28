import { Component, signal } from '@angular/core';
import { SlCard, SlCardBody } from '@slotted/angular/card';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import type { GlyphName } from '@slotted/angular/icon';
import { SlPage, SlPageBody } from '@slotted/angular/page';
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import { SlStack } from '@slotted/angular/stack';
import {
  SlTabBar,
  SlTabBarIcon,
  SlTabBarItem,
  SlTabBarLabel,
  SlTabBarLink,
  SlTabBarList,
} from '@slotted/angular/tab-bar';
import { SlHeading, SlText } from '@slotted/angular/typography';

const DESTINATIONS: { value: string; label: string; glyph: GlyphName }[] = [
  { value: 'overview', label: 'Overview', glyph: 'trending-up' },
  { value: 'orders', label: 'Orders', glyph: 'inbox' },
  { value: 'deliveries', label: 'Deliveries', glyph: 'calendar' },
  { value: 'alerts', label: 'Alerts', glyph: 'bell' },
];
const CUSTOMERS = ['Lumen Bakery', 'Field & Pine', 'Orbit Bikes', 'Marlow Coffee'];

@Component({
  selector: 'app-tab-bar-floating',
  imports: [
    SlCard,
    SlCardBody,
    SlGlyph,
    SlHeading,
    SlIcon,
    SlPage,
    SlPageBody,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlStack,
    SlTabBar,
    SlTabBarIcon,
    SlTabBarItem,
    SlTabBarLabel,
    SlTabBarLink,
    SlTabBarList,
    SlText,
  ],
  template: `
    <div>
      <div slPage ground="surface" landmark="none">
        <header slPageHeader>
          <div slPageHeaderTitleArea>
            <div slPageHeaderTitleRow>
              <div slPageHeaderTitle>
                <h1 slPageHeaderHeading>Orders</h1>
              </div>
            </div>
          </div>
        </header>

        <div slPageBody>
          <div slStack [gap]="4">
            @for (order of orders; track order.id) {
              <div slCard>
                <div slCardBody>
                  <div slStack [gap]="1">
                    <h2 slHeading size="sm">{{ order.customer }}</h2>
                    <p slText size="sm" tone="muted">
                      {{ order.id }}, \${{ order.total }}.00, ready to pack
                    </p>
                  </div>
                </div>
              </div>
            }
          </div>
        </div>
      </div>

      <nav
        slTabBar
        aria-label="Northwind"
        hideOnScroll
        material
        variant="floating"
        [(value)]="section"
      >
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
export class TabBarFloating {
  readonly section = signal<string | null>('orders');
  readonly destinations = DESTINATIONS;
  readonly orders = Array.from({ length: 14 }, (_, index) => ({
    id: `NW-${20418 + index * 13}`,
    customer: CUSTOMERS[index % CUSTOMERS.length],
    total: 184 + index * 37,
  }));
}
