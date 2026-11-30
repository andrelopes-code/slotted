import { Avatar } from '@slotted/react/avatar';
import { Card } from '@slotted/react/card';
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

export default function TopNavigationFrame() {
  return (
    <Stack gap={0}>
      <TopNavigation defaultValue="dashboard">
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
          <Card>
            <TopNavigation defaultValue="dashboard" frame={false} landmark={false}>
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
          </Card>
        </PageBody>
      </Page>
    </Stack>
  );
}
