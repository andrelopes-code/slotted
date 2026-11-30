import { useState } from 'react';
import {
  AppShell,
  AppShellAside,
  AppShellAsideBody,
  AppShellAsideFooter,
  AppShellAsideHeader,
  AppShellAsideToggle,
  AppShellBanner,
  AppShellBrand,
  AppShellMain,
  AppShellNav,
  AppShellNavBody,
  AppShellNavToggle,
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

export default function AppShellAsideExample() {
  const [selected, setSelected] = useState<string | undefined>();
  const details: Record<string, string> = {
    'SH-3101': '12 pallets from Antwerp to Cologne, delivered.',
    'SH-3102': '18 pallets from Rotterdam to Lyon, due Thursday.',
    'SH-3103': '6 pallets from Hamburg to Prague, held at customs.',
  };

  return (
    <AppShell
      asideOpen={selected !== undefined}
      onAsideOpenChange={(open) => {
        if (!open) setSelected(undefined);
      }}
    >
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
              <Inline gap={2}>
                <Button onClick={() => setSelected('SH-3101')} tone="secondary" variant="outline">
                  SH-3101
                </Button>
                <Button onClick={() => setSelected('SH-3102')} tone="secondary" variant="outline">
                  SH-3102
                </Button>
                <Button onClick={() => setSelected('SH-3103')} tone="secondary" variant="outline">
                  SH-3103
                </Button>
              </Inline>
            </Stack>
          </PageBody>
        </Page>
      </AppShellMain>
      <AppShellAside>
        <AppShellAsideHeader>
          <span>{selected}</span>
          <AppShellAsideToggle />
        </AppShellAsideHeader>
        <AppShellAsideBody>
          <Text>{selected === undefined ? '' : details[selected]}</Text>
        </AppShellAsideBody>
        <AppShellAsideFooter>
          <Button>Reschedule pickup</Button>
        </AppShellAsideFooter>
      </AppShellAside>
    </AppShell>
  );
}
