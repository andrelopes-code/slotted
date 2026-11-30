import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlBadge } from '@slotted/angular/badge';
import { SlButton } from '@slotted/angular/button';
import { SlMenu, SlMenuItem, SlMenuTrigger } from '@slotted/angular/menu';
import {
  SlTopNavigation,
  SlTopNavigationAccount,
  SlTopNavigationActions,
  SlTopNavigationBrand,
  SlTopNavigationContext,
  SlTopNavigationCount,
  SlTopNavigationHome,
  SlTopNavigationItem,
  SlTopNavigationLink,
  SlTopNavigationList,
  SlTopNavigationMark,
  SlTopNavigationName,
  SlTopNavigationNav,
  SlTopNavigationNotifications,
} from '@slotted/angular/top-navigation';

@Component({
  selector: 'app-top-navigation-context',
  imports: [
    SlAvatar,
    SlBadge,
    SlButton,
    SlMenu,
    SlMenuItem,
    SlMenuTrigger,
    SlTopNavigation,
    SlTopNavigationAccount,
    SlTopNavigationActions,
    SlTopNavigationBrand,
    SlTopNavigationContext,
    SlTopNavigationCount,
    SlTopNavigationHome,
    SlTopNavigationItem,
    SlTopNavigationLink,
    SlTopNavigationList,
    SlTopNavigationMark,
    SlTopNavigationName,
    SlTopNavigationNav,
    SlTopNavigationNotifications,
  ],
  template: `
    <header slTopNavigation value="dashboard">
      <div slTopNavigationBrand>
        <a slTopNavigationHome href="#home">
          <span slTopNavigationMark>
            <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
              <rect
                fill="var(--slotted-tone-accent-solid)"
                height="18"
                rx="5"
                width="18"
                x="3"
                y="3"
              />
              <path
                d="M7 15.5 12 7l5 8.5"
                stroke="var(--slotted-tone-accent-on-solid)"
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2.2"
              />
            </svg>
          </span>
          <span slTopNavigationName>Northwind Traders</span>
        </a>
      </div>
      <div slTopNavigationContext>
        <button slButton size="sm" tone="secondary" variant="ghost" [slMenuTriggerFor]="workspaces">
          Seattle · Operations
        </button>
        <sl-menu #workspaces align="start">
          <button slMenuItem>Seattle · Operations</button>
          <button slMenuItem>Lyon · Distribution</button>
          <button slMenuItem>Osaka · Wholesale</button>
        </sl-menu>
        <span slBadge size="sm" tone="warning" variant="soft">Staging</span>
      </div>
      <nav slTopNavigationNav>
        <ul slTopNavigationList>
          <li slTopNavigationItem value="dashboard">
            <a slTopNavigationLink href="#dashboard">Dashboard</a>
          </li>
          <li slTopNavigationItem value="orders">
            <a slTopNavigationLink href="#orders">Orders</a>
          </li>
          <li slTopNavigationItem value="inventory">
            <a slTopNavigationLink href="#inventory">Inventory</a>
          </li>
        </ul>
      </nav>
      <div slTopNavigationActions>
        <button slTopNavigationNotifications><span slTopNavigationCount>3</span></button>
        <button slTopNavigationAccount>
          <span
            slAvatar
            decorative
            name="Maria Chen"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
            size="xs"
          ></span>
        </button>
      </div>
    </header>
  `,
})
export class TopNavigationContextExample {}
