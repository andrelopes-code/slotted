import { useState } from 'react';
import {
  AppShell,
  AppShellAside,
  AppShellAsideBody,
  AppShellAsideHeader,
  AppShellAsideToggle,
  AppShellBanner,
  AppShellBrand,
  AppShellMain,
  AppShellNav,
  AppShellNavBody,
  type AppShellNavSide,
  AppShellNavToggle,
  type AppShellSize,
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

export default function AppShellSidesExample() {
  const [navSide, setNavSide] = useState<AppShellNavSide>('start');
  const [navSize, setNavSize] = useState<AppShellSize>('md');
  const [asideSize, setAsideSize] = useState<AppShellSize>('md');

  return (
    <AppShell asideSize={asideSize} navSide={navSide} navSize={navSize}>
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
                Shipments
              </Heading>
              <Text tone="muted">23 in transit, 4 late.</Text>
            </Stack>
            <SegmentedControl
              aria-label="Navigation side"
              onValueChange={(next) => setNavSide(next as AppShellNavSide)}
              value={navSide}
            >
              <Segment value="start">Start</Segment>
              <Segment value="end">End</Segment>
            </SegmentedControl>
            <SegmentedControl
              aria-label="Navigation size"
              onValueChange={(next) => setNavSize(next as AppShellSize)}
              value={navSize}
            >
              <Segment value="sm">SM</Segment>
              <Segment value="md">MD</Segment>
              <Segment value="lg">LG</Segment>
            </SegmentedControl>
            <SegmentedControl
              aria-label="Pane size"
              onValueChange={(next) => setAsideSize(next as AppShellSize)}
              value={asideSize}
            >
              <Segment value="sm">SM</Segment>
              <Segment value="md">MD</Segment>
              <Segment value="lg">LG</Segment>
            </SegmentedControl>
          </PageBody>
        </Page>
      </AppShellMain>
      <AppShellAside>
        <AppShellAsideHeader>
          <span>Shipment SH-3102</span>
          <AppShellAsideToggle />
        </AppShellAsideHeader>
        <AppShellAsideBody>
          <Text>18 pallets from Rotterdam to Lyon, due Thursday.</Text>
        </AppShellAsideBody>
      </AppShellAside>
    </AppShell>
  );
}
