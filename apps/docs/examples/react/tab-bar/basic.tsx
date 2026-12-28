import { useState } from 'react';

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

const SECTIONS: { value: string; label: string; glyph: GlyphName; unit: string }[] = [
  { value: 'overview', label: 'Overview', glyph: 'trending-up', unit: 'open' },
  { value: 'orders', label: 'Orders', glyph: 'inbox', unit: 'lines' },
  { value: 'deliveries', label: 'Deliveries', glyph: 'calendar', unit: 'stops' },
  { value: 'alerts', label: 'Alerts', glyph: 'bell', unit: 'alerts' },
];
const NAMES = ['Cascade Express', 'Harbor Freight', 'Pacific Cold Chain', 'Summit Logistics'];

const ROWS = Array.from({ length: 16 }, (_, index) => ({
  id: `NW-${20418 + index * 13}`,
  name: NAMES[index % NAMES.length],
  amount: 3 + ((index * 7) % 24),
}));

export default function TabBarBasic() {
  const [section, setSection] = useState('orders');

  const current = SECTIONS.find(({ value }) => value === section) ?? SECTIONS[0];

  return (
    <div>
      <PageHeader>
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>{current?.label}</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <List aria-label={current?.label} fill="inset" inset variant="ruled">
          {ROWS.map((row) => (
            <ListItem key={row.id}>
              <ListItemContent>
                <ListItemBody>
                  <ListItemLabel>{row.id}</ListItemLabel>
                  <ListItemDescription>{row.name}</ListItemDescription>
                </ListItemBody>
                <ListItemEnd>
                  {row.amount} {current?.unit}
                </ListItemEnd>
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
        {SECTIONS.map(({ value, label, glyph }) => (
          <TabBarItem href={`#${value}`} key={value} value={value}>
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
