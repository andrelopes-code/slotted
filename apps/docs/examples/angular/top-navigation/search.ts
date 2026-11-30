import { Component, signal } from '@angular/core';
import { SlAvatar } from '@slotted/angular/avatar';
import { SlButton } from '@slotted/angular/button';
import { SlContainer } from '@slotted/angular/container';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
import { SlInline } from '@slotted/angular/inline';
import { SlPage, SlPageBody } from '@slotted/angular/page';
import { SlStack } from '@slotted/angular/stack';
import { SlTextField, SlTextFieldInput, SlTextFieldStart } from '@slotted/angular/text-field';
import {
  SlTopNavigation,
  SlTopNavigationAccount,
  SlTopNavigationActions,
  SlTopNavigationBrand,
  SlTopNavigationCount,
  SlTopNavigationHome,
  SlTopNavigationMark,
  SlTopNavigationName,
  SlTopNavigationNotifications,
  SlTopNavigationSearch,
} from '@slotted/angular/top-navigation';
import { SlText } from '@slotted/angular/typography';

@Component({
  selector: 'app-top-navigation-search',
  imports: [
    SlAvatar,
    SlButton,
    SlContainer,
    SlGlyph,
    SlIcon,
    SlInline,
    SlPage,
    SlPageBody,
    SlStack,
    SlText,
    SlTextField,
    SlTextFieldInput,
    SlTextFieldStart,
    SlTopNavigation,
    SlTopNavigationAccount,
    SlTopNavigationActions,
    SlTopNavigationBrand,
    SlTopNavigationCount,
    SlTopNavigationHome,
    SlTopNavigationMark,
    SlTopNavigationName,
    SlTopNavigationNotifications,
    SlTopNavigationSearch,
  ],
  template: `
    <div slStack [gap]="0">
      <div slContainer size="measure">
        <header slTopNavigation [(searchOpen)]="open">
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
          <div slTopNavigationSearch>
            <div slTextField variant="subtle">
              <span slTextFieldStart
                ><span slIcon><svg slGlyph name="search"></svg></span
              ></span>
              <input
                slTextFieldInput
                type="search"
                aria-label="Search"
                placeholder="Search orders, products, suppliers…"
              />
            </div>
          </div>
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
          <div slInline align="center" [gap]="3">
            <button slButton tone="secondary" variant="outline" (click)="open.set(true)">
              Open the search
            </button>
            <p slText size="sm" tone="muted">Search {{ open() ? 'open' : 'closed' }}</p>
          </div>
        </div>
      </div>
    </div>
  `,
})
export class TopNavigationSearchExample {
  protected readonly open = signal(false);
}
