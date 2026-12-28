import { useState } from 'react';

import {
  AppShell,
  AppShellBanner,
  AppShellBrand,
  AppShellMain,
  AppShellNav,
  AppShellNavBody,
} from '@slotted/react/app-shell';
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
import { Page, PageBody } from '@slotted/react/page';
import {
  SideNavigation,
  SideNavigationIcon,
  SideNavigationItem,
  SideNavigationLabel,
  SideNavigationLink,
  SideNavigationList,
} from '@slotted/react/side-navigation';
import { TabBar, TabBarIcon, TabBarItem, TabBarLabel } from '@slotted/react/tab-bar';

const DESTINATIONS: { value: string; label: string; glyph: GlyphName }[] = [
  { value: 'overview', label: 'Overview', glyph: 'trending-up' },
  { value: 'orders', label: 'Orders', glyph: 'inbox' },
  { value: 'deliveries', label: 'Deliveries', glyph: 'calendar' },
  { value: 'alerts', label: 'Alerts', glyph: 'bell' },
];
const ORDERS = Array.from({ length: 20 }, (_, index) => ({
  id: `NW-${20418 + index * 13}`,
  customer: ['Lumen Bakery', 'Field & Pine', 'Orbit Bikes', 'Marlow Coffee'][index % 4],
  lines: 3 + ((index * 7) % 24),
}));

export default function TabBarInAShell() {
  const [section, setSection] = useState<string | null>('orders');

  return (
    <AppShell>
      <AppShellBanner>
        <AppShellBrand>Northwind</AppShellBrand>
      </AppShellBanner>

      <AppShellNav>
        <AppShellNavBody>
          <SideNavigation value={section} onValueChange={setSection}>
            <SideNavigationList>
              {DESTINATIONS.map(({ value, label, glyph }) => (
                <SideNavigationItem key={value} value={value}>
                  <SideNavigationLink href={`#${value}`}>
                    <SideNavigationIcon>
                      <Icon>
                        <Glyph name={glyph} />
                      </Icon>
                    </SideNavigationIcon>
                    <SideNavigationLabel>{label}</SideNavigationLabel>
                  </SideNavigationLink>
                </SideNavigationItem>
              ))}
            </SideNavigationList>
          </SideNavigation>
        </AppShellNavBody>
      </AppShellNav>

      <AppShellMain>
        <Page landmark="none">
          <PageBody>
            <List aria-label="Orders" variant="ruled">
              {ORDERS.map((order) => (
                <ListItem key={order.id}>
                  <ListItemContent>
                    <ListItemBody>
                      <ListItemLabel>{order.customer}</ListItemLabel>
                      <ListItemDescription>{order.id}</ListItemDescription>
                    </ListItemBody>
                    <ListItemEnd>{order.lines} lines</ListItemEnd>
                  </ListItemContent>
                </ListItem>
              ))}
            </List>
          </PageBody>
        </Page>
      </AppShellMain>

      <TabBar aria-label="Northwind" value={section} onValueChange={setSection}>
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
    </AppShell>
  );
}
