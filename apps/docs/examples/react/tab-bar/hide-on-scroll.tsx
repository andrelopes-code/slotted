import { useRef, useState } from 'react';

import { Container } from '@slotted/react/container';
import { Glyph, Icon } from '@slotted/react/icon';
import type { GlyphName } from '@slotted/react/icon';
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
import { TabBar, TabBarIcon, TabBarItem, TabBarLabel } from '@slotted/react/tab-bar';

const DESTINATIONS: { value: string; label: string; glyph: GlyphName }[] = [
  { value: 'activity', label: 'Activity', glyph: 'clock' },
  { value: 'orders', label: 'Orders', glyph: 'inbox' },
  { value: 'search', label: 'Search', glyph: 'search' },
  { value: 'alerts', label: 'Alerts', glyph: 'bell' },
];
const EVENTS = [
  'Packed in Reno',
  'Left the dock',
  'Delivered',
  'Payment received',
  'Label printed',
];

const ACTIVITY = Array.from({ length: 48 }, (_, index) => ({
  id: `NW-${20418 + index * 13}`,
  event: EVENTS[index % EVENTS.length],
  minutes: 2 + index * 6,
}));

export default function TabBarHideOnScroll() {
  const top = useRef<HTMLDivElement>(null);
  const [section, setSection] = useState('activity');

  /* A second press on the section already open goes back to its beginning. */
  function handleClick(value: string) {
    if (value === section) top.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  return (
    <div ref={top}>
      <PageHeader elastic material size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Activity</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <List aria-label="Activity" fill="inset" inset variant="ruled">
          {ACTIVITY.map((entry) => (
            <ListItem key={entry.id}>
              <ListItemContent>
                <ListItemBody>
                  <ListItemLabel>{entry.id}</ListItemLabel>
                  <ListItemDescription>{entry.event}</ListItemDescription>
                </ListItemBody>
                <ListItemEnd>{entry.minutes} min ago</ListItemEnd>
              </ListItemContent>
            </ListItem>
          ))}
        </List>
      </Container>

      <TabBar
        aria-label="Northwind"
        hideOnScroll
        material
        value={section}
        onValueChange={(next) => setSection(next ?? '')}
      >
        {DESTINATIONS.map(({ value, label, glyph }) => (
          <TabBarItem
            href={`#${value}`}
            key={value}
            value={value}
            onClick={() => handleClick(value)}
          >
            <TabBarIcon>
              <Icon>
                <Glyph name={glyph} />
              </Icon>
            </TabBarIcon>
            <TabBarLabel>{label}</TabBarLabel>
          </TabBarItem>
        ))}
      </TabBar>
    </div>
  );
}
