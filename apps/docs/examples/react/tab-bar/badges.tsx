import { useState } from 'react';

import { Container } from '@slotted/react/container';
import { Glyph, Icon } from '@slotted/react/icon';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemBody,
  ListItemContent,
  ListItemDescription,
  ListItemEnd,
  ListItemLabel,
} from '@slotted/react/list-item';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import {
  TabBar,
  TabBarBadge,
  TabBarIcon,
  TabBarItem,
  TabBarLabel,
  TabBarMore,
} from '@slotted/react/tab-bar';
import { VisuallyHidden } from '@slotted/react/visually-hidden';

const SENDERS = ['Ana Ribeiro', 'Marcus Lee', 'Priya Nair', 'Tom Becker'];
const SUBJECTS = ['Missing pallet', 'New delivery window', 'Invoice question', 'Damaged box'];

const MESSAGES = Array.from({ length: 14 }, (_, index) => ({
  id: index,
  sender: SENDERS[index % SENDERS.length],
  subject: SUBJECTS[(index * 3) % SUBJECTS.length],
  time: `${8 + Math.floor(index / 2)}:${index % 2 === 0 ? '05' : '40'}`,
}));

export default function TabBarBadges() {
  const [section, setSection] = useState('messages');

  return (
    <div>
      <PageHeader>
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Messages</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <List aria-label="Messages" fill="inset" inset variant="ruled">
          {MESSAGES.map((message) => (
            <ListItem key={message.id}>
              <ListItemContent>
                <ListItemBody>
                  <ListItemLabel>{message.sender}</ListItemLabel>
                  <ListItemDescription>{message.subject}</ListItemDescription>
                </ListItemBody>
                <ListItemEnd>{message.time}</ListItemEnd>
              </ListItemContent>
            </ListItem>
          ))}
        </List>
      </Container>

      <TabBar
        aria-label="Northwind"
        value={section}
        onValueChange={(next) => setSection(next ?? '')}
      >
        <TabBarItem href="#overview" value="overview">
          <TabBarIcon>
            <Icon>
              <Glyph name="trending-up" />
            </Icon>
          </TabBarIcon>
          <TabBarLabel>Overview</TabBarLabel>
        </TabBarItem>
        <TabBarItem href="#messages" value="messages">
          <TabBarIcon>
            <Icon>
              <Glyph name="inbox" />
            </Icon>
          </TabBarIcon>
          <TabBarLabel>Messages</TabBarLabel>
          <TabBarBadge count={4}>
            <VisuallyHidden>unread</VisuallyHidden>
          </TabBarBadge>
        </TabBarItem>
        <TabBarItem href="#orders" value="orders">
          <TabBarIcon>
            <Icon>
              <Glyph name="file-text" />
            </Icon>
          </TabBarIcon>
          <TabBarLabel>Orders</TabBarLabel>
          <TabBarBadge count={128}>
            <VisuallyHidden>to pack</VisuallyHidden>
          </TabBarBadge>
        </TabBarItem>
        <TabBarItem href="#alerts" value="alerts">
          <TabBarIcon>
            <Icon>
              <Glyph name="bell" />
            </Icon>
          </TabBarIcon>
          <TabBarLabel>Alerts</TabBarLabel>
          <TabBarBadge shape="dot">
            <VisuallyHidden>New alerts</VisuallyHidden>
          </TabBarBadge>
        </TabBarItem>
        <TabBarMore
          badge={
            <TabBarBadge shape="dot">
              <VisuallyHidden>New reports</VisuallyHidden>
            </TabBarBadge>
          }
        >
          <TabBarItem href="#reports" value="reports">
            <TabBarIcon>
              <Icon>
                <Glyph name="file-spreadsheet" />
              </Icon>
            </TabBarIcon>
            <TabBarLabel>Reports</TabBarLabel>
            <TabBarBadge count={2}>
              <VisuallyHidden>new</VisuallyHidden>
            </TabBarBadge>
          </TabBarItem>
          <TabBarItem href="#schedule" value="schedule">
            <TabBarIcon>
              <Icon>
                <Glyph name="calendar" />
              </Icon>
            </TabBarIcon>
            <TabBarLabel>Delivery schedule</TabBarLabel>
          </TabBarItem>
        </TabBarMore>
      </TabBar>
    </div>
  );
}
