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
import { TabBar, TabBarIcon, TabBarItem, TabBarLabel, TabBarMore } from '@slotted/react/tab-bar';

interface Destination {
  value: string;
  label: string;
  glyph: GlyphName;
}

const DESTINATIONS: Destination[] = [
  { value: 'overview', label: 'Overview', glyph: 'trending-up' },
  { value: 'orders', label: 'Orders', glyph: 'inbox' },
  { value: 'deliveries', label: 'Deliveries', glyph: 'calendar' },
  { value: 'alerts', label: 'Alerts', glyph: 'bell' },
  { value: 'returns', label: 'Returns', glyph: 'rotate-ccw' },
  { value: 'invoices', label: 'Supplier invoices', glyph: 'file-text' },
  { value: 'reports', label: 'Reports', glyph: 'file-spreadsheet' },
];
const WAREHOUSES = ['Reno, NV', 'Boise, ID', 'Tacoma, WA', 'Oakland, CA'];

const ROWS = Array.from({ length: 16 }, (_, index) => ({
  id: `NW-${20418 + index * 13}`,
  warehouse: WAREHOUSES[index % WAREHOUSES.length],
  lines: 3 + ((index * 7) % 24),
}));

export default function TabBarWithMore() {
  const [section, setSection] = useState('orders');

  const label = DESTINATIONS.find(({ value }) => value === section)?.label;

  return (
    <div>
      <PageHeader>
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>{label}</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <List aria-label={label} fill="inset" inset variant="ruled">
          {ROWS.map((row) => (
            <ListItem key={row.id}>
              <ListItemContent>
                <ListItemBody>
                  <ListItemLabel>{row.id}</ListItemLabel>
                  <ListItemDescription>{row.warehouse}</ListItemDescription>
                </ListItemBody>
                <ListItemEnd>{row.lines} lines</ListItemEnd>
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
        {DESTINATIONS.slice(0, 4).map((destination) => (
          <DestinationItem key={destination.value} {...destination} />
        ))}

        <TabBarMore>
          {DESTINATIONS.slice(4).map((destination) => (
            <DestinationItem key={destination.value} {...destination} />
          ))}
        </TabBarMore>
      </TabBar>
    </div>
  );
}

function DestinationItem({ value, label, glyph }: Destination) {
  return (
    <TabBarItem href={`#${value}`} value={value}>
      <TabBarIcon>
        <Icon>
          <Glyph name={glyph} />
        </Icon>
      </TabBarIcon>
      <TabBarLabel>{label}</TabBarLabel>
    </TabBarItem>
  );
}
