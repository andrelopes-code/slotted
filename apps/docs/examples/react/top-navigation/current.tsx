import { useState } from 'react';

import { Avatar } from '@slotted/react/avatar';
import { Page, PageBody } from '@slotted/react/page';
import { Stack } from '@slotted/react/stack';
import {
  TopNavigation,
  TopNavigationAccount,
  TopNavigationActions,
  TopNavigationBrand,
  TopNavigationCount,
  TopNavigationHome,
  TopNavigationItem,
  TopNavigationLink,
  TopNavigationList,
  TopNavigationMark,
  TopNavigationName,
  TopNavigationNav,
  TopNavigationNotifications,
} from '@slotted/react/top-navigation';
import { Text } from '@slotted/react/typography';

export default function TopNavigationCurrent() {
  const [value, setValue] = useState<string | null>('orders');

  return (
    <Stack gap={0}>
      <TopNavigation onValueChange={setValue} value={value}>
        <TopNavigationBrand>
          <TopNavigationHome href="#home">
            <TopNavigationMark>
              <svg aria-hidden="true" fill="none" viewBox="0 0 24 24">
                <rect
                  fill="var(--slotted-tone-accent-solid)"
                  height="18"
                  rx="5"
                  width="18"
                  x="3"
                  y="3"
                />
                <path
                  d="M7 15.5 12 7l5 8.5"
                  stroke="var(--slotted-tone-accent-on-solid)"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2.2"
                />
              </svg>
            </TopNavigationMark>
            <TopNavigationName>Northwind Traders</TopNavigationName>
          </TopNavigationHome>
        </TopNavigationBrand>
        <TopNavigationNav>
          <TopNavigationList>
            <TopNavigationItem value="dashboard">
              <TopNavigationLink href="#dashboard">Dashboard</TopNavigationLink>
            </TopNavigationItem>
            <TopNavigationItem value="orders">
              <TopNavigationLink href="#orders">Orders</TopNavigationLink>
            </TopNavigationItem>
            <TopNavigationItem value="inventory">
              <TopNavigationLink href="#inventory">Inventory</TopNavigationLink>
            </TopNavigationItem>
            <TopNavigationItem value="suppliers">
              <TopNavigationLink href="#suppliers">Suppliers</TopNavigationLink>
            </TopNavigationItem>
          </TopNavigationList>
        </TopNavigationNav>
        <TopNavigationActions>
          <TopNavigationNotifications>
            <TopNavigationCount>3</TopNavigationCount>
          </TopNavigationNotifications>
          <TopNavigationAccount>
            <Avatar
              decorative
              name="Maria Chen"
              src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
              size="xs"
            />
          </TopNavigationAccount>
        </TopNavigationActions>
      </TopNavigation>
      <Page ground="surface" landmark="none">
        <PageBody>
          <Text size="sm" tone="muted">
            Current destination: {value}
          </Text>
        </PageBody>
      </Page>
    </Stack>
  );
}
