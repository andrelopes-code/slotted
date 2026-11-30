import { useState } from 'react';
import {
  AppShell,
  AppShellBanner,
  AppShellBrand,
  AppShellMain,
  AppShellNav,
  AppShellNavBody,
  AppShellNavHeader,
  AppShellNavRail,
  AppShellNavToggle,
} from '@slotted/react/app-shell';
import { IconButton } from '@slotted/react/button';
import { Glyph, Icon } from '@slotted/react/icon';
import { Page, PageBody } from '@slotted/react/page';
import {
  SideNavigation,
  SideNavigationIcon,
  SideNavigationItem,
  SideNavigationLabel,
  SideNavigationLink,
  SideNavigationList,
} from '@slotted/react/side-navigation';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

export default function AppShellNavRailExample() {
  const [active, setActive] = useState('sales');
  const titles: Record<string, string> = {
    sales: 'Sales',
    warehouse: 'Warehouse',
    finance: 'Finance',
  };

  return (
    <AppShell primary="main">
      <AppShellBanner>
        <AppShellBrand>
          <AppShellNavToggle />
          <span>Northwind</span>
        </AppShellBrand>
      </AppShellBanner>
      <AppShellNav>
        <AppShellNavRail aria-label="Modules">
          <IconButton
            aria-current={active === 'sales' ? 'true' : undefined}
            aria-label="Sales"
            onClick={() => setActive('sales')}
            tone="secondary"
            variant={active === 'sales' ? 'solid' : 'ghost'}
          >
            <Glyph name="inbox" />
          </IconButton>
          <IconButton
            aria-current={active === 'warehouse' ? 'true' : undefined}
            aria-label="Warehouse"
            onClick={() => setActive('warehouse')}
            tone="secondary"
            variant={active === 'warehouse' ? 'solid' : 'ghost'}
          >
            <Glyph name="calendar" />
          </IconButton>
          <IconButton
            aria-current={active === 'finance' ? 'true' : undefined}
            aria-label="Finance"
            onClick={() => setActive('finance')}
            tone="secondary"
            variant={active === 'finance' ? 'solid' : 'ghost'}
          >
            <Glyph name="trending-up" />
          </IconButton>
          <AppShellNavToggle />
        </AppShellNavRail>
        <AppShellNavHeader>{titles[active]}</AppShellNavHeader>
        <AppShellNavBody>
          {active === 'sales' && (
            <SideNavigation defaultValue="orders">
              <SideNavigationList>
                <SideNavigationItem value="orders">
                  <SideNavigationLink href="#orders">
                    <SideNavigationIcon>
                      <Icon>
                        <Glyph name="inbox" />
                      </Icon>
                    </SideNavigationIcon>
                    <SideNavigationLabel>Orders</SideNavigationLabel>
                  </SideNavigationLink>
                </SideNavigationItem>
                <SideNavigationItem value="quotes">
                  <SideNavigationLink href="#quotes">
                    <SideNavigationIcon>
                      <Icon>
                        <Glyph name="file-text" />
                      </Icon>
                    </SideNavigationIcon>
                    <SideNavigationLabel>Quotes</SideNavigationLabel>
                  </SideNavigationLink>
                </SideNavigationItem>
              </SideNavigationList>
            </SideNavigation>
          )}
          {active === 'warehouse' && (
            <SideNavigation defaultValue="shipments">
              <SideNavigationList>
                <SideNavigationItem value="shipments">
                  <SideNavigationLink href="#shipments">
                    <SideNavigationIcon>
                      <Icon>
                        <Glyph name="calendar" />
                      </Icon>
                    </SideNavigationIcon>
                    <SideNavigationLabel>Shipments</SideNavigationLabel>
                  </SideNavigationLink>
                </SideNavigationItem>
                <SideNavigationItem value="counts">
                  <SideNavigationLink href="#counts">
                    <SideNavigationIcon>
                      <Icon>
                        <Glyph name="clock" />
                      </Icon>
                    </SideNavigationIcon>
                    <SideNavigationLabel>Cycle counts</SideNavigationLabel>
                  </SideNavigationLink>
                </SideNavigationItem>
              </SideNavigationList>
            </SideNavigation>
          )}
          {active === 'finance' && (
            <SideNavigation defaultValue="invoices">
              <SideNavigationList>
                <SideNavigationItem value="invoices">
                  <SideNavigationLink href="#invoices">
                    <SideNavigationIcon>
                      <Icon>
                        <Glyph name="file-spreadsheet" />
                      </Icon>
                    </SideNavigationIcon>
                    <SideNavigationLabel>Invoices</SideNavigationLabel>
                  </SideNavigationLink>
                </SideNavigationItem>
                <SideNavigationItem value="reports">
                  <SideNavigationLink href="#reports">
                    <SideNavigationIcon>
                      <Icon>
                        <Glyph name="trending-up" />
                      </Icon>
                    </SideNavigationIcon>
                    <SideNavigationLabel>Reports</SideNavigationLabel>
                  </SideNavigationLink>
                </SideNavigationItem>
              </SideNavigationList>
            </SideNavigation>
          )}
        </AppShellNavBody>
      </AppShellNav>
      <AppShellMain>
        <Page ground="surface" landmark="none">
          <PageBody>
            <Stack gap={2}>
              <Heading level={1} size="md">
                Orders
              </Heading>
              <Text tone="muted">128 open orders, 14 awaiting payment.</Text>
            </Stack>
          </PageBody>
        </Page>
      </AppShellMain>
    </AppShell>
  );
}
