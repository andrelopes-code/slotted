import { useState } from 'react';
import {
  AppShell,
  AppShellBanner,
  AppShellBrand,
  type AppShellCollapsedTo,
  AppShellMain,
  AppShellNav,
  AppShellNavBody,
  AppShellNavToggle,
} from '@slotted/react/app-shell';
import { Glyph, Icon } from '@slotted/react/icon';
import { Page, PageBody } from '@slotted/react/page';
import { Segment, SegmentedControl } from '@slotted/react/segmented-control';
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

export default function AppShellRailExample() {
  const [collapsedTo, setCollapsedTo] = useState<AppShellCollapsedTo>('rail');

  return (
    <AppShell collapsedTo={collapsedTo} defaultNavOpen={false}>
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
                Reports
              </Heading>
              <Text tone="muted">Margin by warehouse, updated at 06:00.</Text>
            </Stack>
            <SegmentedControl
              aria-label="Closed navigation"
              onValueChange={(next) => setCollapsedTo(next as AppShellCollapsedTo)}
              value={collapsedTo}
            >
              <Segment value="rail">Rail</Segment>
              <Segment value="hidden">Hidden</Segment>
            </SegmentedControl>
          </PageBody>
        </Page>
      </AppShellMain>
    </AppShell>
  );
}
