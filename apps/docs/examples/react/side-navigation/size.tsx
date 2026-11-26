import { Glyph, Icon } from '@slotted/react/icon';
import { Inline } from '@slotted/react/inline';
import {
  SideNavigation,
  SideNavigationCount,
  SideNavigationIcon,
  SideNavigationItem,
  SideNavigationLabel,
  SideNavigationLink,
  SideNavigationList,
} from '@slotted/react/side-navigation';

export default function SideNavigationSize() {
  return (
    <Inline gap={8}>
      <SideNavigation size="sm" aria-label="Small" defaultValue="orders">
        <SideNavigationList>
          <SideNavigationItem value="overview">
            <SideNavigationLink href="#overview">
              <SideNavigationIcon>
                <Icon>
                  <Glyph name="trending-up" />
                </Icon>
              </SideNavigationIcon>
              <SideNavigationLabel>Overview</SideNavigationLabel>
            </SideNavigationLink>
          </SideNavigationItem>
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
          <SideNavigationItem value="customers">
            <SideNavigationLink href="#customers">
              <SideNavigationIcon>
                <Icon>
                  <Glyph name="person" />
                </Icon>
              </SideNavigationIcon>
              <SideNavigationLabel>Customers</SideNavigationLabel>
            </SideNavigationLink>
          </SideNavigationItem>
        </SideNavigationList>
      </SideNavigation>
      <SideNavigation size="md" aria-label="Medium" defaultValue="orders">
        <SideNavigationList>
          <SideNavigationItem value="overview">
            <SideNavigationLink href="#overview">
              <SideNavigationIcon>
                <Icon>
                  <Glyph name="trending-up" />
                </Icon>
              </SideNavigationIcon>
              <SideNavigationLabel>Overview</SideNavigationLabel>
            </SideNavigationLink>
          </SideNavigationItem>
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
          <SideNavigationItem value="customers">
            <SideNavigationLink href="#customers">
              <SideNavigationIcon>
                <Icon>
                  <Glyph name="person" />
                </Icon>
              </SideNavigationIcon>
              <SideNavigationLabel>Customers</SideNavigationLabel>
            </SideNavigationLink>
          </SideNavigationItem>
        </SideNavigationList>
      </SideNavigation>
      <SideNavigation size="lg" aria-label="Large" defaultValue="orders">
        <SideNavigationList>
          <SideNavigationItem value="overview">
            <SideNavigationLink href="#overview">
              <SideNavigationIcon>
                <Icon>
                  <Glyph name="trending-up" />
                </Icon>
              </SideNavigationIcon>
              <SideNavigationLabel>Overview</SideNavigationLabel>
            </SideNavigationLink>
          </SideNavigationItem>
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
          <SideNavigationItem value="customers">
            <SideNavigationLink href="#customers">
              <SideNavigationIcon>
                <Icon>
                  <Glyph name="person" />
                </Icon>
              </SideNavigationIcon>
              <SideNavigationLabel>Customers</SideNavigationLabel>
            </SideNavigationLink>
          </SideNavigationItem>
        </SideNavigationList>
      </SideNavigation>
    </Inline>
  );
}
