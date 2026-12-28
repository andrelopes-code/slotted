import { Component, signal } from '@angular/core';
import { SlContainer } from '@slotted/angular/container';
import { SlGlyph, SlIcon } from '@slotted/angular/icon';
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
  SlTabBarBadge,
  SlTabBarIcon,
  SlTabBarItem,
  SlTabBarLabel,
  SlTabBarLink,
  SlTabBarList,
  SlTabBarMore,
  SlTabBarMoreList,
} from '@slotted/angular/tab-bar';
import { SlVisuallyHidden } from '@slotted/angular/visually-hidden';

const SENDERS = ['Ana Ribeiro', 'Marcus Lee', 'Priya Nair', 'Tom Becker'];
const SUBJECTS = ['Missing pallet', 'New delivery window', 'Invoice question', 'Damaged box'];

@Component({
  selector: 'app-tab-bar-badges',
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
    SlTabBarBadge,
    SlTabBarIcon,
    SlTabBarItem,
    SlTabBarLabel,
    SlTabBarLink,
    SlTabBarList,
    SlTabBarMore,
    SlTabBarMoreList,
    SlVisuallyHidden,
  ],
  template: `
    <div>
      <header slPageHeader>
        <div slPageHeaderTitleArea>
          <div slPageHeaderTitleRow>
            <div slPageHeaderTitle>
              <h1 slPageHeaderHeading>Messages</h1>
            </div>
          </div>
        </div>
      </header>

      <div slContainer>
        <ul slList aria-label="Messages" fill="inset" inset variant="ruled">
          @for (row of messages; track row.id) {
            <li slListItem>
              <div slListItemContent>
                <div slListItemBody>
                  <span slListItemLabel>{{ row.sender }}</span>
                  <span slListItemDescription>{{ row.subject }}</span>
                </div>
                <div slListItemEnd>{{ row.time }}</div>
              </div>
            </li>
          }
        </ul>
      </div>

      <nav slTabBar aria-label="Northwind" [(value)]="section">
        <ul slTabBarList>
          <li slTabBarItem value="overview">
            <a slTabBarLink href="#overview">
              <span slTabBarIcon>
                <span slIcon><svg slGlyph name="trending-up"></svg></span>
              </span>
              <span slTabBarLabel>Overview</span>
            </a>
          </li>
          <li slTabBarItem value="messages">
            <a slTabBarLink href="#messages">
              <span slTabBarIcon>
                <span slIcon><svg slGlyph name="inbox"></svg></span>
              </span>
              <span slTabBarLabel>Messages</span>
              <span slTabBarBadge [count]="4"><span slVisuallyHidden>unread</span></span>
            </a>
          </li>
          <li slTabBarItem value="orders">
            <a slTabBarLink href="#orders">
              <span slTabBarIcon>
                <span slIcon><svg slGlyph name="file-text"></svg></span>
              </span>
              <span slTabBarLabel>Orders</span>
              <span slTabBarBadge [count]="128"><span slVisuallyHidden>to pack</span></span>
            </a>
          </li>
          <li slTabBarItem value="alerts">
            <a slTabBarLink href="#alerts">
              <span slTabBarIcon>
                <span slIcon><svg slGlyph name="bell"></svg></span>
              </span>
              <span slTabBarLabel>Alerts</span>
              <span slTabBarBadge shape="dot"><span slVisuallyHidden>New alerts</span></span>
            </a>
          </li>
          <li slTabBarMore>
            <span slTabBarBadge shape="dot"><span slVisuallyHidden>New reports</span></span>
            <ul slTabBarMoreList>
              <li slTabBarItem value="reports">
                <a slTabBarLink href="#reports">
                  <span slTabBarIcon>
                    <span slIcon><svg slGlyph name="file-spreadsheet"></svg></span>
                  </span>
                  <span slTabBarLabel>Reports</span>
                  <span slTabBarBadge [count]="2"><span slVisuallyHidden>new</span></span>
                </a>
              </li>
              <li slTabBarItem value="schedule">
                <a slTabBarLink href="#schedule">
                  <span slTabBarIcon>
                    <span slIcon><svg slGlyph name="calendar"></svg></span>
                  </span>
                  <span slTabBarLabel>Delivery schedule</span>
                </a>
              </li>
            </ul>
          </li>
        </ul>
      </nav>
    </div>
  `,
})
export class TabBarBadges {
  readonly section = signal<string | null>('messages');
  readonly messages = Array.from({ length: 14 }, (_, index) => ({
    id: index,
    sender: SENDERS[index % SENDERS.length],
    subject: SUBJECTS[(index * 3) % SUBJECTS.length],
    time: `${8 + Math.floor(index / 2)}:${index % 2 === 0 ? '05' : '40'}`,
  }));
}
