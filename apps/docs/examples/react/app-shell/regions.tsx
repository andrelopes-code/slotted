import {
  AppShell,
  AppShellActions,
  AppShellBanner,
  AppShellBrand,
  AppShellCenter,
  AppShellFooter,
  AppShellMain,
  AppShellNav,
  AppShellNavBody,
  AppShellNavFooter,
  AppShellNavHeader,
  AppShellNavPinned,
  AppShellNavToggle,
} from '@slotted/react/app-shell';
import { Avatar } from '@slotted/react/avatar';
import { Button, IconButton } from '@slotted/react/button';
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
import { TextField } from '@slotted/react/text-field';
import { Heading, Text } from '@slotted/react/typography';

export default function AppShellRegionsExample() {
  return (
    <AppShell>
      <AppShellBanner>
        <AppShellBrand>
          <AppShellNavToggle />
          <span>Northwind</span>
        </AppShellBrand>
        <AppShellCenter>
          <TextField
            aria-label="Search orders"
            placeholder="Search orders"
            start={
              <Icon>
                <Glyph name="search" />
              </Icon>
            }
            type="search"
          />
        </AppShellCenter>
        <AppShellActions>
          <IconButton aria-label="Notifications" tone="secondary" variant="ghost">
            <Glyph name="bell" />
          </IconButton>
          <Avatar
            name="Maria Chen"
            src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
          />
        </AppShellActions>
      </AppShellBanner>
      <AppShellNav>
        <AppShellNavHeader>Rotterdam warehouse</AppShellNavHeader>
        <AppShellNavPinned>
          <Button>New order</Button>
        </AppShellNavPinned>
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
        <AppShellNavFooter>
          <Text size="sm" tone="muted">
            Maria Chen, shift lead
          </Text>
        </AppShellNavFooter>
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
      <AppShellFooter>Northwind Traders, EU region</AppShellFooter>
    </AppShell>
  );
}
