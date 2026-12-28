import { useState } from 'react';

import { Card, CardBody } from '@slotted/react/card';
import { Glyph, Icon } from '@slotted/react/icon';
import type { GlyphName } from '@slotted/react/icon';
import { Page, PageBody } from '@slotted/react/page';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Stack } from '@slotted/react/stack';
import { TabBar, TabBarIcon, TabBarItem, TabBarLabel } from '@slotted/react/tab-bar';
import { Heading, Text } from '@slotted/react/typography';

const DESTINATIONS: { value: string; label: string; glyph: GlyphName }[] = [
  { value: 'overview', label: 'Overview', glyph: 'trending-up' },
  { value: 'orders', label: 'Orders', glyph: 'inbox' },
  { value: 'deliveries', label: 'Deliveries', glyph: 'calendar' },
  { value: 'alerts', label: 'Alerts', glyph: 'bell' },
];
const ORDERS = Array.from({ length: 14 }, (_, index) => ({
  id: `NW-${20418 + index * 13}`,
  customer: ['Lumen Bakery', 'Field & Pine', 'Orbit Bikes', 'Marlow Coffee'][index % 4],
  total: 184 + index * 37,
}));

export default function TabBarFloating() {
  const [section, setSection] = useState('orders');

  return (
    <div>
      <Page ground="surface" landmark="none">
        <PageHeader>
          <PageHeaderTitleArea>
            <PageHeaderTitleRow>
              <PageHeaderTitle>
                <PageHeaderHeading>Orders</PageHeaderHeading>
              </PageHeaderTitle>
            </PageHeaderTitleRow>
          </PageHeaderTitleArea>
        </PageHeader>

        <PageBody>
          <Stack gap={4}>
            {ORDERS.map((order) => (
              <Card key={order.id}>
                <CardBody>
                  <Stack gap={1}>
                    <Heading level={2} size="sm">
                      {order.customer}
                    </Heading>
                    <Text size="sm" tone="muted">
                      {order.id}, ${order.total}.00, ready to pack
                    </Text>
                  </Stack>
                </CardBody>
              </Card>
            ))}
          </Stack>
        </PageBody>
      </Page>

      <TabBar
        aria-label="Northwind"
        hideOnScroll
        material
        value={section}
        variant="floating"
        onValueChange={(next) => setSection(next ?? '')}
      >
        {DESTINATIONS.map(({ value, label, glyph }) => (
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
