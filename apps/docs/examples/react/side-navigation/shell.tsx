import {
  AppShell,
  AppShellBanner,
  AppShellBrand,
  AppShellMain,
  AppShellNav,
  AppShellNavToggle,
} from '@slotted/react/app-shell';
import { Glyph, Icon } from '@slotted/react/icon';
import { Page, PageBody } from '@slotted/react/page';
import {
  SideNavigation,
  SideNavigationCount,
  SideNavigationGroup,
  SideNavigationIcon,
  SideNavigationItem,
  SideNavigationLabel,
  SideNavigationLink,
  SideNavigationList,
  SideNavigationSection,
  SideNavigationSectionLabel,
  SideNavigationTrigger,
} from '@slotted/react/side-navigation';

export default function SideNavigationShell() {
  return (
    <AppShell>
      <AppShellBanner>
        <AppShellNavToggle />
        <AppShellBrand>Northwind</AppShellBrand>
      </AppShellBanner>
      <AppShellNav>
        <SideNavigation defaultValue="orders" defaultExpanded={['shipments']}>
          <SideNavigationSection>
            <SideNavigationSectionLabel>Operations</SideNavigationSectionLabel>
            <SideNavigationList>
              <SideNavigationItem value="orders">
                <SideNavigationLink href="#orders">
                  <SideNavigationIcon>
                    <Icon>
                      <Glyph name="inbox" />
                    </Icon>
                  </SideNavigationIcon>
                  <SideNavigationLabel>Orders</SideNavigationLabel>
                  <SideNavigationCount>128</SideNavigationCount>
                </SideNavigationLink>
              </SideNavigationItem>
              <SideNavigationItem value="shipments">
                <SideNavigationTrigger>
                  <SideNavigationIcon>
                    <Icon>
                      <Glyph name="calendar" />
                    </Icon>
                  </SideNavigationIcon>
                  <SideNavigationLabel>Shipments</SideNavigationLabel>
                </SideNavigationTrigger>
                <SideNavigationGroup>
                  <SideNavigationItem value="late">
                    <SideNavigationLink href="#late">
                      <SideNavigationLabel>Late</SideNavigationLabel>
                    </SideNavigationLink>
                  </SideNavigationItem>
                  <SideNavigationItem value="delivered">
                    <SideNavigationLink href="#delivered">
                      <SideNavigationLabel>Delivered</SideNavigationLabel>
                    </SideNavigationLink>
                  </SideNavigationItem>
                </SideNavigationGroup>
              </SideNavigationItem>
            </SideNavigationList>
          </SideNavigationSection>
          <SideNavigationSection>
            <SideNavigationSectionLabel>Finance</SideNavigationSectionLabel>
            <SideNavigationList>
              <SideNavigationItem value="invoices">
                <SideNavigationLink href="#invoices">
                  <SideNavigationIcon>
                    <Icon>
                      <Glyph name="file-text" />
                    </Icon>
                  </SideNavigationIcon>
                  <SideNavigationLabel>Invoices</SideNavigationLabel>
                </SideNavigationLink>
              </SideNavigationItem>
            </SideNavigationList>
          </SideNavigationSection>
        </SideNavigation>
      </AppShellNav>
      <AppShellMain>
        <Page ground="surface" landmark="none">
          <PageBody>
            <h1>Orders</h1>
          </PageBody>
        </Page>
      </AppShellMain>
    </AppShell>
  );
}
