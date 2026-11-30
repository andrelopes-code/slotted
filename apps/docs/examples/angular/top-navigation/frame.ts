import { Component } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlCard } from '@slotted/angular/card';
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

@Component({
  selector: 'app-top-navigation-frame',
  imports: [
    SlAvatar,
    SlCard,
    SlPage,
    SlPageBody,
    SlStack,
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
      <div slPage ground="surface" landmark="none">
        <div slPageBody>
          <div slCard>
            <div slTopNavigation value="dashboard" [frame]="false" [landmark]="false">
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
            </div>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class TopNavigationFrame {}
