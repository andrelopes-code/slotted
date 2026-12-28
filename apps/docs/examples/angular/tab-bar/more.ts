import { Component, computed, signal } from '@angular/core';
import { SlContainer } from '@slotted/angular/container';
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
import {
  SlPageHeader,
  SlPageHeaderHeading,
  SlPageHeaderTitle,
  SlPageHeaderTitleArea,
  SlPageHeaderTitleRow,
} from '@slotted/angular/page-header';
import {
  SlTabBar,
  SlTabBarIcon,
  SlTabBarItem,
  SlTabBarLabel,
  SlTabBarLink,
  SlTabBarList,
  SlTabBarMore,
  SlTabBarMoreList,
} from '@slotted/angular/tab-bar';

const DESTINATIONS: { value: string; label: string; glyph: GlyphName }[] = [
  { value: 'overview', label: 'Overview', glyph: 'trending-up' },
  { value: 'orders', label: 'Orders', glyph: 'inbox' },
  { value: 'deliveries', label: 'Deliveries', glyph: 'calendar' },
  { value: 'alerts', label: 'Alerts', glyph: 'bell' },
  { value: 'returns', label: 'Returns', glyph: 'rotate-ccw' },
  { value: 'invoices', label: 'Supplier invoices', glyph: 'file-text' },
  { value: 'reports', label: 'Reports', glyph: 'file-spreadsheet' },
];
const WAREHOUSES = ['Reno, NV', 'Boise, ID', 'Tacoma, WA', 'Oakland, CA'];

@Component({
  selector: 'app-tab-bar-more',
  imports: [
    SlContainer,
    SlGlyph,
    SlIcon,
    SlList,
    SlListItem,
    SlListItemBody,
    SlListItemContent,
    SlListItemDescription,
    SlListItemEnd,
    SlListItemLabel,
    SlPageHeader,
    SlPageHeaderHeading,
    SlPageHeaderTitle,
    SlPageHeaderTitleArea,
    SlPageHeaderTitleRow,
    SlTabBar,
    SlTabBarIcon,
    SlTabBarItem,
    SlTabBarLabel,
    SlTabBarLink,
    SlTabBarList,
    SlTabBarMore,
    SlTabBarMoreList,
  ],
  template: `
    <div>
      <header slPageHeader>
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>{{ label() }}</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <ul slList [attr.aria-label]="label()" fill="inset" inset variant="ruled">
          @for (row of rows; track row.id) {
            <li slListItem>
              <div slListItemContent>
                <div slListItemBody>
                  <span slListItemLabel>{{ row.id }}</span>
                  <span slListItemDescription>{{ row.warehouse }}</span>
                </div>
                <div slListItemEnd>{{ row.lines }} lines</div>
              </div>
            </li>
          }
        </ul>
      </div>

      <nav slTabBar aria-label="Northwind" [(value)]="section">
        <ul slTabBarList>
          @for (item of shown; track item.value) {
            <li slTabBarItem [value]="item.value">
              <a slTabBarLink [href]="'#' + item.value">
                <span slTabBarIcon>
                  <span slIcon><svg slGlyph [name]="item.glyph"></svg></span>
                </span>
                <span slTabBarLabel>{{ item.label }}</span>
              </a>
            </li>
          }

          <li slTabBarMore>
            <ul slTabBarMoreList>
              @for (item of others; track item.value) {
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
          </li>
        </ul>
      </nav>
    </div>
  `,
})
export class TabBarWithMore {
  readonly section = signal<string | null>('orders');
  readonly label = computed(
    () => DESTINATIONS.find(({ value }) => value === this.section())?.label,
  );
  readonly shown = DESTINATIONS.slice(0, 4);
  readonly others = DESTINATIONS.slice(4);
  readonly rows = Array.from({ length: 16 }, (_, index) => ({
    id: `NW-${20418 + index * 13}`,
    warehouse: WAREHOUSES[index % WAREHOUSES.length],
    lines: 3 + ((index * 7) % 24),
  }));
}
