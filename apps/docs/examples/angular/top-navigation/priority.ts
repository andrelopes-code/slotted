import { Component, signal } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlContainer } from '@slotted/angular/container';
import { SlPage, SlPageBody } from '@slotted/angular/page';
import { SlStack } from '@slotted/angular/stack';
import {
  SlTopNavigation,
  SlTopNavigationAccount,
  SlTopNavigationActions,
  SlTopNavigationBrand,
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
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-top-navigation-priority',
  imports: [
    SlAvatar,
    SlContainer,
    SlPage,
    SlPageBody,
    SlStack,
    SlText,
    SlTopNavigation,
    SlTopNavigationAccount,
    SlTopNavigationActions,
    SlTopNavigationBrand,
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
    <div slStack [gap]="0">
      <div slContainer size="measure">
        <header slTopNavigation value="dashboard" (collapseChange)="folded.set($event)">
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
              <li slTopNavigationItem value="dashboard" priority="high">
                <a slTopNavigationLink href="#dashboard">Dashboard</a>
              </li>
              <li slTopNavigationItem value="orders" priority="high">
                <a slTopNavigationLink href="#orders">Orders</a>
              </li>
              <li slTopNavigationItem value="inventory">
                <a slTopNavigationLink href="#inventory">Inventory</a>
              </li>
              <li slTopNavigationItem value="suppliers" priority="medium">
                <a slTopNavigationLink href="#suppliers">Suppliers</a>
              </li>
              <li slTopNavigationItem value="reports" priority="low">
                <a slTopNavigationLink href="#reports">Reports</a>
              </li>
              <li slTopNavigationItem value="billing" priority="low">
                <a slTopNavigationLink href="#billing">Billing</a>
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
      </div>
      <div slPage ground="surface" landmark="none">
        <div slPageBody>
          <p slText size="sm" tone="muted">
            @if (folded().length === 0) {
              Nothing folded.
            } @else {
              Folded into More: {{ folded().join(', ') }}.
            }
          </p>
        </div>
      </div>
    </div>
  `,
})
export class TopNavigationPriority {
  protected readonly folded = signal<readonly string[]>([]);
}
