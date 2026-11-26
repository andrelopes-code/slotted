import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Glyph, Icon } from '@slotted/react/icon';
import { Inline } from '@slotted/react/inline';
import {
  SideNavigation,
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

export default function SideNavigationCurrent() {
  const [value, setValue] = useState<string | null>('overview');

  return (
    <Stack gap={4}>
      <SideNavigation value={value} onValueChange={setValue}>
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
            <SideNavigationTrigger>
              <SideNavigationIcon>
                <Icon>
                  <Glyph name="inbox" />
                </Icon>
              </SideNavigationIcon>
              <SideNavigationLabel>Orders</SideNavigationLabel>
            </SideNavigationTrigger>
            <SideNavigationGroup>
              <SideNavigationItem value="all-orders">
                <SideNavigationLink href="#all-orders">
                  <SideNavigationLabel>All orders</SideNavigationLabel>
                </SideNavigationLink>
              </SideNavigationItem>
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
      <Inline gap={2}>
        <Button size="sm" onClick={() => setValue('late')}>
          Late orders
        </Button>
        <Button size="sm" onClick={() => setValue('overview')}>
          Overview
        </Button>
      </Inline>
      <Text size="sm" tone="muted">
        Current: {value}
      </Text>
    </Stack>
  );
}
