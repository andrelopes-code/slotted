import { Component, signal } from '@angular/core';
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

const DESTINATIONS: { value: string; label: string; glyph: GlyphName }[] = [
  { value: 'activity', label: 'Activity', glyph: 'clock' },
  { value: 'orders', label: 'Orders', glyph: 'inbox' },
  { value: 'search', label: 'Search', glyph: 'search' },
  { value: 'alerts', label: 'Alerts', glyph: 'bell' },
];
const EVENTS = [
  'Packed in Reno',
  'Left the dock',
  'Delivered',
  'Payment received',
  'Label printed',
];

@Component({
  selector: 'app-tab-bar-hide-on-scroll',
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
    <div #top>
      <header slPageHeader elastic material size="lg">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Activity</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <ul slList aria-label="Activity" fill="inset" inset variant="ruled">
          @for (row of activity; track row.id) {
            <li slListItem>
              <div slListItemContent>
                <div slListItemBody>
                  <span slListItemLabel>{{ row.id }}</span>
                  <span slListItemDescription>{{ row.event }}</span>
                </div>
                <div slListItemEnd>{{ row.minutes }} min ago</div>
              </div>
            </li>
          }
        </ul>
      </div>

      <nav slTabBar aria-label="Northwind" hideOnScroll material [(value)]="section">
        <ul slTabBarList>
          @for (item of destinations; track item.value) {
            <li slTabBarItem [value]="item.value">
              <a slTabBarLink [href]="'#' + item.value" (click)="toTop(item.value, top)">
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
export class TabBarHideOnScroll {
  readonly section = signal<string | null>('activity');
  readonly destinations = DESTINATIONS;
  readonly activity = Array.from({ length: 48 }, (_, index) => ({
    id: `NW-${20418 + index * 13}`,
    event: EVENTS[index % EVENTS.length],
    minutes: 2 + index * 6,
  }));

  /** A second press on the section already open goes back to its beginning. */
  toTop(value: string, top: HTMLElement) {
    if (value === this.section()) top.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
