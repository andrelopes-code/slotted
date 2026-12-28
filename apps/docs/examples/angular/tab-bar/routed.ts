import { Component, computed, signal } from '@angular/core';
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
import {
  SlTabBar,
  SlTabBarIcon,
  SlTabBarItem,
  SlTabBarLabel,
  SlTabBarLink,
  SlTabBarList,
} from '@slotted/angular/tab-bar';
import { SlText } from '@slotted/angular/typography';

const ROUTES: { to: string; label: string; glyph: GlyphName }[] = [
  { to: '/overview', label: 'Overview', glyph: 'trending-up' },
  { to: '/orders', label: 'Orders', glyph: 'inbox' },
  { to: '/deliveries', label: 'Deliveries', glyph: 'calendar' },
  { to: '/alerts', label: 'Alerts', glyph: 'bell' },
];

/*
 * This preview has no router, so it says itself which address is current. With one,
 * the link takes the place of `current` and of the listener:
 *
 *   <li slTabBarItem>
 *     <a slTabBarLink [routerLink]="route.to" routerLinkActive ariaCurrentWhenActive="page">
 */

@Component({
  selector: 'app-tab-bar-routed',
  imports: [
    SlGlyph,
    SlIcon,
    SlPage,
    SlPageBody,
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
    SlText,
  ],
  template: `
    <!-- A page shorter than the screen is a column of its height: the bar ends it at the bottom edge. -->
    <div style="display: flex; flex-direction: column; min-block-size: 100dvh">
      <div slPage ground="surface" landmark="none">
        <header slPageHeader>
          <div slPageHeaderTitleArea>
            <div slPageHeaderTitleRow>
              <div slPageHeaderTitle>
                <h1 slPageHeaderHeading>{{ label() }}</h1>
              </div>
            </div>
          </div>
        </header>

        <div slPageBody>
          <p slText tone="muted">The address of this screen is {{ path() }}.</p>
        </div>
      </div>

      <nav slTabBar aria-label="Northwind">
        <ul slTabBarList>
          @for (route of routes; track route.to) {
            <li slTabBarItem [current]="path() === route.to">
              <a slTabBarLink [href]="route.to" (click)="navigate($event, route.to)">
                <span slTabBarIcon>
                  <span slIcon><svg slGlyph [name]="route.glyph"></svg></span>
                </span>
                <span slTabBarLabel>{{ route.label }}</span>
              </a>
            </li>
          }
        </ul>
      </nav>
    </div>
  `,
})
export class TabBarRouted {
  readonly path = signal('/orders');
  readonly routes = ROUTES;
  readonly label = computed(() => ROUTES.find(({ to }) => to === this.path())?.label);

  navigate(event: Event, to: string) {
    event.preventDefault();
    this.path.set(to);
  }
}
