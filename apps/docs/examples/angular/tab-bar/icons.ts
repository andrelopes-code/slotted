import { Component } from '@angular/core';
import { SlIcon } from '@slotted/angular/icon';
import {
  SlTabBar,
  SlTabBarIcon,
  SlTabBarItem,
  SlTabBarLabel,
  SlTabBarLink,
  SlTabBarList,
} from '@slotted/angular/tab-bar';

/** Each mark twice: the outline of a destination at rest, and the filled one of the current. */
const DESTINATIONS = [
  { value: 'home', label: 'Home', path: 'M4 10.5 12 4l8 6.5V19a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z' },
  { value: 'saved', label: 'Saved', path: 'M7 4h10a1 1 0 0 1 1 1v15l-6-4-6 4V5a1 1 0 0 1 1-1z' },
  {
    value: 'messages',
    label: 'Messages',
    path: 'M5 5h14a1 1 0 0 1 1 1v9a1 1 0 0 1-1 1h-7l-5 4v-4H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1z',
  },
  {
    value: 'account',
    label: 'Account',
    path: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zm-7 8a7 7 0 0 1 14 0z',
  },
];

@Component({
  selector: 'app-tab-bar-icons',
  imports: [
    SlIcon,
    SlTabBar,
    SlTabBarIcon,
    SlTabBarItem,
    SlTabBarLabel,
    SlTabBarLink,
    SlTabBarList,
  ],
  template: `
    <nav slTabBar aria-label="Marketplace" position="static" value="home">
      <ul slTabBarList>
        @for (item of destinations; track item.value) {
          <li slTabBarItem [value]="item.value">
            <a slTabBarLink [href]="'#' + item.value">
              <span slTabBarIcon>
                <span slIcon data-when="rest">
                  <svg
                    fill="none"
                    stroke="currentColor"
                    stroke-linejoin="round"
                    stroke-width="2"
                    viewBox="0 0 24 24"
                  >
                    <path [attr.d]="item.path" />
                  </svg>
                </span>
                <span slIcon data-when="current">
                  <svg
                    fill="currentColor"
                    stroke="currentColor"
                    stroke-linejoin="round"
                    stroke-width="2"
                    viewBox="0 0 24 24"
                  >
                    <path [attr.d]="item.path" />
                  </svg>
                </span>
              </span>
              <span slTabBarLabel>{{ item.label }}</span>
            </a>
          </li>
        }
      </ul>
    </nav>
  `,
})
export class TabBarIcons {
  readonly destinations = DESTINATIONS;
}
