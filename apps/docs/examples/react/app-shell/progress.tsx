import { useState } from 'react';
import {
  AppShell,
  AppShellBanner,
  AppShellBrand,
  AppShellMain,
  AppShellNav,
  AppShellNavBody,
  AppShellNavToggle,
  AppShellProgress,
} from '@slotted/react/app-shell';
import { Button } from '@slotted/react/button';
import { Glyph, Icon } from '@slotted/react/icon';
import { Inline } from '@slotted/react/inline';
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

export default function AppShellProgressExample() {
  const [loading, setLoading] = useState(false);

  function handleRefresh() {
    setLoading(true);
    setTimeout(() => setLoading(false), 2500);
  }

  return (
    <AppShell>
      <AppShellBanner>
        <AppShellBrand>
          <AppShellNavToggle />
          <span>Northwind</span>
        </AppShellBrand>
      </AppShellBanner>
      <AppShellNav>
        <AppShellNavBody>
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
              <Inline gap={2}>
                <Button onClick={handleRefresh}>Open reports</Button>
              </Inline>
            </Stack>
          </PageBody>
        </Page>
      </AppShellMain>
      <AppShellProgress loading={loading} />
    </AppShell>
  );
}
