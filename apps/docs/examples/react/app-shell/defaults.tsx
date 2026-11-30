import {
  AppShell,
  AppShellBanner,
  AppShellBrand,
  AppShellDefaultsProvider,
  AppShellMain,
  AppShellNav,
  AppShellNavBody,
  AppShellNavToggle,
} from '@slotted/react/app-shell';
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

export default function AppShellDefaultsExample() {
  return (
    <AppShellDefaultsProvider canvas="panel" navSize="sm" primary="nav">
      <AppShell messages={{ skipToMain: 'Skip to the order list' }}>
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
              </Stack>
            </PageBody>
          </Page>
        </AppShellMain>
      </AppShell>
    </AppShellDefaultsProvider>
  );
}
