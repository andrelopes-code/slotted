import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlGlyph } from '@slotted/angular/icon';
import { SlMenu, SlMenuItem, SlMenuSeparator, SlMenuTrigger } from '@slotted/angular/menu';
import {
  SlPopover,
  SlPopoverBody,
  SlPopoverContent,
  SlPopoverDescription,
  SlPopoverHeader,
  SlPopoverLayer,
  SlPopoverTitle,
  SlPopoverTrigger,
} from '@slotted/angular/popover';
import {
  SlTopNavigation,
  SlTopNavigationAccount,
  SlTopNavigationAction,
  SlTopNavigationActions,
  SlTopNavigationBrand,
  SlTopNavigationCount,
  SlTopNavigationHelp,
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
  selector: 'app-top-navigation-actions',
  imports: [
    SlAvatar,
    SlGlyph,
    SlMenu,
    SlMenuItem,
    SlMenuSeparator,
    SlMenuTrigger,
    SlPopover,
    SlPopoverBody,
    SlPopoverContent,
    SlPopoverDescription,
    SlPopoverHeader,
    SlPopoverLayer,
    SlPopoverTitle,
    SlPopoverTrigger,
    SlTopNavigation,
    SlTopNavigationAccount,
    SlTopNavigationAction,
    SlTopNavigationActions,
    SlTopNavigationBrand,
    SlTopNavigationCount,
    SlTopNavigationHelp,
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
      <nav slTopNavigationNav>
        <ul slTopNavigationList>
          <li slTopNavigationItem value="dashboard">
            <a slTopNavigationLink href="#dashboard">Dashboard</a>
          </li>
          <li slTopNavigationItem value="orders">
            <a slTopNavigationLink href="#orders">Orders</a>
          </li>
        </ul>
      </nav>
      <div slTopNavigationActions>
        <a slTopNavigationHelp href="#help"></a>
        <ng-container slPopover align="end">
          <button slTopNavigationAction slPopoverTrigger label="Approvals, 7 pending">
            <svg slGlyph name="circle-check"></svg>
            <span slTopNavigationCount>7</span>
          </button>
          <ng-template slPopoverLayer>
            <div slPopoverContent>
              <div slPopoverHeader><div slPopoverTitle>Approvals</div></div>
              <div slPopoverBody>
                <div slPopoverDescription>
                  Purchase order 10248 and credit note 88 are waiting for approval.
                </div>
              </div>
            </div>
          </ng-template>
        </ng-container>
        <ng-container slPopover align="end">
          <button slTopNavigationNotifications slPopoverTrigger>
            <span slTopNavigationCount>128</span>
          </button>
          <ng-template slPopoverLayer>
            <div slPopoverContent>
              <div slPopoverHeader><div slPopoverTitle>Notifications</div></div>
              <div slPopoverBody>
                <div slPopoverDescription>Order 10251 shipped late to Lyon.</div>
              </div>
            </div>
          </ng-template>
        </ng-container>
        <button slTopNavigationAccount [slMenuTriggerFor]="account">
          <span
            slAvatar
            decorative
            name="Maria Chen"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
            size="xs"
          ></span>
          <span>Maria Chen</span>
        </button>
        <sl-menu #account align="end">
          <button slMenuItem>Profile</button>
          <button slMenuItem>Preferences</button>
          <hr slMenuSeparator />
          <button slMenuItem>Sign out</button>
        </sl-menu>
      </div>
    </header>
  `,
})
export class TopNavigationActionsExample {}
