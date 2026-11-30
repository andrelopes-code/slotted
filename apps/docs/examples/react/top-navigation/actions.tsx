import { Avatar } from '@slotted/react/avatar';
import { Glyph } from '@slotted/react/icon';
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@slotted/react/menu';
import {
  Popover,
  PopoverBody,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverLayer,
  PopoverTitle,
  PopoverTrigger,
} from '@slotted/react/popover';
import {
  TopNavigation,
  TopNavigationAccount,
  TopNavigationAction,
  TopNavigationActions,
  TopNavigationBrand,
  TopNavigationCount,
  TopNavigationHelp,
  TopNavigationHome,
  TopNavigationItem,
  TopNavigationLink,
  TopNavigationList,
  TopNavigationMark,
  TopNavigationName,
  TopNavigationNav,
  TopNavigationNotifications,
} from '@slotted/react/top-navigation';

export default function TopNavigationActionsExample() {
  return (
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
        <TopNavigationHelp href="#help" />
        <Popover align="end">
          <PopoverTrigger
            render={(props) => (
              <TopNavigationAction {...props} aria-label="Approvals, 7 pending">
                <Glyph name="circle-check" />
                <TopNavigationCount>7</TopNavigationCount>
              </TopNavigationAction>
            )}
          />
          <PopoverLayer>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>Approvals</PopoverTitle>
              </PopoverHeader>
              <PopoverBody>
                <PopoverDescription>
                  Purchase order 10248 and credit note 88 are waiting for approval.
                </PopoverDescription>
              </PopoverBody>
            </PopoverContent>
          </PopoverLayer>
        </Popover>
        <Popover align="end">
          <PopoverTrigger
            render={(props) => (
              <TopNavigationNotifications {...props}>
                <TopNavigationCount>128</TopNavigationCount>
              </TopNavigationNotifications>
            )}
          />
          <PopoverLayer>
            <PopoverContent>
              <PopoverHeader>
                <PopoverTitle>Notifications</PopoverTitle>
              </PopoverHeader>
              <PopoverBody>
                <PopoverDescription>Order 10251 shipped late to Lyon.</PopoverDescription>
              </PopoverBody>
            </PopoverContent>
          </PopoverLayer>
        </Popover>
        <Menu align="end">
          <MenuTrigger
            render={(props) => (
              <TopNavigationAccount {...props}>
                <Avatar
                  decorative
                  name="Maria Chen"
                  src="https://api.dicebear.com/11.x/lorelei/svg?seed=Maria%20Chen&backgroundColor=b6e3f4,c0aede,d1d4f9,ffd5dc,ffdfbf"
                  size="xs"
                />
                <span>Maria Chen</span>
              </TopNavigationAccount>
            )}
          />
          <MenuContent>
            <MenuItem>Profile</MenuItem>
            <MenuItem>Preferences</MenuItem>
            <MenuSeparator />
            <MenuItem>Sign out</MenuItem>
          </MenuContent>
        </Menu>
      </TopNavigationActions>
    </TopNavigation>
  );
}
