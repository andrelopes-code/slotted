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
} from '@slotted/angular/tab-bar';

const SECTIONS: { value: string; label: string; glyph: GlyphName; unit: string }[] = [
  { value: 'overview', label: 'Overview', glyph: 'trending-up', unit: 'open' },
  { value: 'orders', label: 'Orders', glyph: 'inbox', unit: 'lines' },
  { value: 'deliveries', label: 'Deliveries', glyph: 'calendar', unit: 'stops' },
  { value: 'alerts', label: 'Alerts', glyph: 'bell', unit: 'alerts' },
];
const NAMES = ['Cascade Express', 'Harbor Freight', 'Pacific Cold Chain', 'Summit Logistics'];

@Component({
  selector: 'app-tab-bar-basic',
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
  ],
  template: `
    <div>
      <header slPageHeader>
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>{{ current().label }}</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <ul slList [attr.aria-label]="current().label" fill="inset" inset variant="ruled">
          @for (row of rows; track row.id) {
            <li slListItem>
              <div slListItemContent>
                <div slListItemBody>
                  <span slListItemLabel>{{ row.id }}</span>
                  <span slListItemDescription>{{ row.name }}</span>
                </div>
                <div slListItemEnd>{{ row.amount }} {{ current().unit }}</div>
              </div>
            </li>
          }
        </ul>
      </div>

      <nav slTabBar aria-label="Northwind" [(value)]="section">
        <ul slTabBarList>
          @for (item of sections; track item.value) {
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
export class TabBarBasic {
  readonly section = signal<string | null>('orders');
  readonly sections = SECTIONS;
  readonly current = computed(
    () => SECTIONS.find(({ value }) => value === this.section()) ?? SECTIONS[0]!,
  );
  readonly rows = Array.from({ length: 16 }, (_, index) => ({
    id: `NW-${20418 + index * 13}`,
    name: NAMES[index % NAMES.length],
    amount: 3 + ((index * 7) % 24),
  }));
}
