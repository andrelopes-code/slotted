import { Component } from '@angular/core';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import {
  SlTabBar,
  SlTabBarIcon,
  SlTabBarItem,
  SlTabBarLabel,
  SlTabBarLink,
  SlTabBarList,
} from '@slotted/angular/tab-bar';

@Component({
  selector: 'app-tab-bar-states',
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
    <nav slTabBar aria-label="Offline" position="static" value="orders">
      <ul slTabBarList>
        <li slTabBarItem value="overview">
          <a slTabBarLink href="#overview">
            <span slTabBarIcon>
              <span slIcon><svg slGlyph name="trending-up"></svg></span>
            </span>
            <span slTabBarLabel>Overview</span>
          </a>
        </li>
        <li slTabBarItem value="orders">
          <a slTabBarLink href="#orders">
            <span slTabBarIcon>
              <span slIcon><svg slGlyph name="inbox"></svg></span>
            </span>
            <span slTabBarLabel>Orders</span>
          </a>
        </li>
        <li slTabBarItem disabled value="messages">
          <a slTabBarLink href="#messages">
            <span slTabBarIcon>
              <span slIcon><svg slGlyph name="cloud-off"></svg></span>
            </span>
            <span slTabBarLabel>Messages</span>
          </a>
        </li>
        <li slTabBarItem value="alerts">
          <a slTabBarLink href="#alerts">
            <span slTabBarIcon>
              <span slIcon><svg slGlyph name="bell"></svg></span>
            </span>
            <span slTabBarLabel>Alerts</span>
          </a>
        </li>
      </ul>
    </nav>
  `,
})
export class TabBarStates {}
