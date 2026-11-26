import { useState } from 'react';

import { Glyph, Icon } from '@slotted/react/icon';
import { Kbd } from '@slotted/react/kbd';
import {
  SideNavigation,
  SideNavigationCount,
  SideNavigationDivider,
  SideNavigationEnd,
  SideNavigationIcon,
  SideNavigationItem,
  SideNavigationLabel,
  SideNavigationLink,
  SideNavigationList,
  SideNavigationSection,
  SideNavigationSectionLabel,
} from '@slotted/react/side-navigation';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function SideNavigationSections() {
  const [last, setLast] = useState('None yet');

  return (
    <Stack gap={4}>
      <SideNavigation defaultValue="orders">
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
              <SideNavigationLink href="#shipments">
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="calendar" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>Shipments</SideNavigationLabel>
              </SideNavigationLink>
            </SideNavigationItem>
            <SideNavigationItem value="returns">
              <SideNavigationLink href="#returns">
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="rotate-ccw" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>Returns</SideNavigationLabel>
              </SideNavigationLink>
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
            <SideNavigationItem value="payouts">
              <SideNavigationLink href="#payouts">
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="trending-up" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>Payouts</SideNavigationLabel>
              </SideNavigationLink>
            </SideNavigationItem>
            <SideNavigationDivider />
            <SideNavigationItem value="new-order">
              <SideNavigationLink onClick={() => setLast('New order')}>
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="plus" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>New order</SideNavigationLabel>
                <SideNavigationEnd>
                  <Kbd>N</Kbd>
                </SideNavigationEnd>
              </SideNavigationLink>
            </SideNavigationItem>
          </SideNavigationList>
        </SideNavigationSection>
      </SideNavigation>
      <Text size="sm" tone="muted">
        Last command: {last}
      </Text>
    </Stack>
  );
}
