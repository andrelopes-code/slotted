import { useState } from 'react';
import {
  AppShell,
  AppShellBanner,
  AppShellBrand,
  type AppShellCanvas,
  AppShellMain,
  AppShellNav,
  AppShellNavBody,
  AppShellNavToggle,
  type AppShellPrimary,
  type AppShellSeparation,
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

export default function AppShellArrangementExample() {
  const [primary, setPrimary] = useState<AppShellPrimary>('banner');
  const [canvas, setCanvas] = useState<AppShellCanvas>('flush');
  const [separation, setSeparation] = useState<AppShellSeparation>('rule');

  return (
    <AppShell canvas={canvas} primary={primary} separation={separation}>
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
            <SegmentedControl
              aria-label="Primary region"
              onValueChange={(next) => setPrimary(next as AppShellPrimary)}
              value={primary}
            >
              <Segment value="banner">Banner</Segment>
              <Segment value="nav">Nav</Segment>
              <Segment value="main">Main</Segment>
            </SegmentedControl>
            <SegmentedControl
              aria-label="Canvas"
              onValueChange={(next) => setCanvas(next as AppShellCanvas)}
              value={canvas}
            >
              <Segment value="inset">Inset</Segment>
              <Segment value="flush">Flush</Segment>
              <Segment value="floating">Floating</Segment>
              <Segment value="panel">Panel</Segment>
            </SegmentedControl>
            <SegmentedControl
              aria-label="Separation"
              onValueChange={(next) => setSeparation(next as AppShellSeparation)}
              value={separation}
            >
              <Segment value="rule">Rule</Segment>
              <Segment value="tone">Tone</Segment>
            </SegmentedControl>
          </PageBody>
        </Page>
      </AppShellMain>
    </AppShell>
  );
}
