import { Component, computed, signal } from '@angular/core';
import { SlContainer } from '@slotted/angular/container';
import { SlFab, SlFabButton, SlFabIcon, SlFabLabel } from '@slotted/angular/fab';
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

const SECTIONS: {
  value: string;
  title: string;
  glyph: GlyphName;
  action: { glyph: GlyphName; label: string };
  rows: { title: string; note: string; end: string }[];
}[] = [
  {
    value: 'orders',
    title: 'Orders',
    glyph: 'inbox',
    action: { glyph: 'plus', label: 'New order' },
    rows: [
      { title: 'NW-20418', note: 'Harbor Coffee', end: '$1,284.00' },
      { title: 'NW-20431', note: 'Pine & Salt', end: '$642.50' },
      { title: 'NW-20444', note: 'Vale Studio', end: '$318.00' },
    ],
  },
  {
    value: 'notes',
    title: 'Notes',
    glyph: 'file-text',
    action: { glyph: 'pencil', label: 'Write' },
    rows: [
      { title: 'Dock schedule', note: 'Trucks at 9:00 and 14:00', end: 'Today' },
      { title: 'Cup suppliers', note: 'Three quotes to compare', end: 'Monday' },
    ],
  },
  {
    value: 'files',
    title: 'Files',
    glyph: 'file',
    action: { glyph: 'upload', label: 'Upload a file' },
    rows: [
      { title: 'Price list.pdf', note: 'Shared with sales', end: '1.2 MB' },
      { title: 'Reno floor plan.png', note: 'Only you', end: '840 KB' },
    ],
  },
];

@Component({
  selector: 'app-fab-swap',
  imports: [
    SlContainer,
    SlFab,
    SlFabButton,
    SlFabIcon,
    SlFabLabel,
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
    <div style="display: flex; flex-direction: column; min-block-size: 100dvh">
      <header slPageHeader material size="lg">
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>{{ section().title }}</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <ul slList [attr.aria-label]="section().title" fill="inset" inset variant="ruled">
          @for (entry of section().rows; track entry.title) {
            <li slListItem>
              <div slListItemContent>
                <div slListItemBody>
                  <span slListItemLabel>{{ entry.title }}</span>
                  <span slListItemDescription>{{ entry.note }}</span>
                </div>
                <div slListItemEnd>{{ entry.end }}</div>
              </div>
            </li>
          }
        </ul>
      </div>

      <div slFab>
        <button slFabButton>
          <span slFabIcon>
            <span slIcon><svg slGlyph [name]="section().action.glyph"></svg></span>
          </span>
          <span slFabLabel>{{ section().action.label }}</span>
        </button>
      </div>

      <nav slTabBar aria-label="Northwind" [(value)]="value">
        <ul slTabBarList>
          @for (entry of sections; track entry.value) {
            <li slTabBarItem [value]="entry.value">
              <button slTabBarLink>
                <span slTabBarIcon>
                  <span slIcon><svg slGlyph [name]="entry.glyph"></svg></span>
                </span>
                <span slTabBarLabel>{{ entry.title }}</span>
              </button>
            </li>
          }
        </ul>
      </nav>
    </div>
  `,
})
export class FabSwap {
  readonly sections = SECTIONS;
  readonly value = signal<string | null>('orders');
  readonly section = computed(
    () => SECTIONS.find((entry) => entry.value === this.value()) ?? SECTIONS[0]!,
  );
}
