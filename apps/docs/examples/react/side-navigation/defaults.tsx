import { Glyph, Icon } from '@slotted/react/icon';
import {
  SideNavigation,
  SideNavigationDefaultsProvider,
  SideNavigationGroup,
  SideNavigationIcon,
  SideNavigationItem,
  SideNavigationLabel,
  SideNavigationLink,
  SideNavigationList,
  SideNavigationTrigger,
} from '@slotted/react/side-navigation';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function SideNavigationDefaults() {
  return (
    <SideNavigationDefaultsProvider multiple={false} guides={false} truncate="middle">
      <Stack gap={4}>
        <Text size="sm" tone="muted">
          Inherited from the provider
        </Text>
        <SideNavigation defaultExpanded={['orders']} aria-label="Inherited">
          <SideNavigationList>
            <SideNavigationItem value="orders">
              <SideNavigationTrigger>
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="inbox" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>Orders</SideNavigationLabel>
              </SideNavigationTrigger>
              <SideNavigationGroup>
                <SideNavigationItem value="late">
                  <SideNavigationLink href="#late">
                    <SideNavigationLabel>Late</SideNavigationLabel>
                  </SideNavigationLink>
                </SideNavigationItem>
                <SideNavigationItem value="shipped">
                  <SideNavigationLink href="#shipped">
                    <SideNavigationLabel>Shipped</SideNavigationLabel>
                  </SideNavigationLink>
                </SideNavigationItem>
              </SideNavigationGroup>
            </SideNavigationItem>
            <SideNavigationItem value="inventory">
              <SideNavigationTrigger>
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="file-archive" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>Inventory</SideNavigationLabel>
              </SideNavigationTrigger>
              <SideNavigationGroup>
                <SideNavigationItem value="stock-levels">
                  <SideNavigationLink href="#stock-levels">
                    <SideNavigationLabel>Stock levels</SideNavigationLabel>
                  </SideNavigationLink>
                </SideNavigationItem>
                <SideNavigationItem value="transfers">
                  <SideNavigationLink href="#transfers">
                    <SideNavigationLabel>Transfers</SideNavigationLabel>
                  </SideNavigationLink>
                </SideNavigationItem>
              </SideNavigationGroup>
            </SideNavigationItem>
            <SideNavigationItem value="monthly">
              <SideNavigationLink href="#monthly">
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="file-text" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>
                  Monthly report · September 2026 · Tacoma warehouse
                </SideNavigationLabel>
              </SideNavigationLink>
            </SideNavigationItem>
          </SideNavigationList>
        </SideNavigation>
        <Text size="sm" tone="muted">
          Guides stated on the column
        </Text>
        <SideNavigation guides defaultExpanded={['orders']} aria-label="Stated">
          <SideNavigationList>
            <SideNavigationItem value="orders">
              <SideNavigationTrigger>
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="inbox" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>Orders</SideNavigationLabel>
              </SideNavigationTrigger>
              <SideNavigationGroup>
                <SideNavigationItem value="late">
                  <SideNavigationLink href="#late">
                    <SideNavigationLabel>Late</SideNavigationLabel>
                  </SideNavigationLink>
                </SideNavigationItem>
                <SideNavigationItem value="shipped">
                  <SideNavigationLink href="#shipped">
                    <SideNavigationLabel>Shipped</SideNavigationLabel>
                  </SideNavigationLink>
                </SideNavigationItem>
              </SideNavigationGroup>
            </SideNavigationItem>
            <SideNavigationItem value="inventory">
              <SideNavigationTrigger>
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="file-archive" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>Inventory</SideNavigationLabel>
              </SideNavigationTrigger>
              <SideNavigationGroup>
                <SideNavigationItem value="stock-levels">
                  <SideNavigationLink href="#stock-levels">
                    <SideNavigationLabel>Stock levels</SideNavigationLabel>
                  </SideNavigationLink>
                </SideNavigationItem>
                <SideNavigationItem value="transfers">
                  <SideNavigationLink href="#transfers">
                    <SideNavigationLabel>Transfers</SideNavigationLabel>
                  </SideNavigationLink>
                </SideNavigationItem>
              </SideNavigationGroup>
            </SideNavigationItem>
            <SideNavigationItem value="monthly">
              <SideNavigationLink href="#monthly">
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="file-text" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>
                  Monthly report · September 2026 · Tacoma warehouse
                </SideNavigationLabel>
              </SideNavigationLink>
            </SideNavigationItem>
          </SideNavigationList>
        </SideNavigation>
      </Stack>
    </SideNavigationDefaultsProvider>
  );
}
