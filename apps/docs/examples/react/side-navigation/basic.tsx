import { Glyph, Icon } from '@slotted/react/icon';
import {
  SideNavigation,
  SideNavigationCount,
  SideNavigationIcon,
  SideNavigationItem,
  SideNavigationLabel,
  SideNavigationLink,
  SideNavigationList,
} from '@slotted/react/side-navigation';

export default function SideNavigationBasic() {
  return (
    <SideNavigation defaultValue="orders">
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
        <SideNavigationItem value="returns">
          <SideNavigationLink href="#returns">
            <SideNavigationIcon>
              <Icon>
                <Glyph name="rotate-ccw" />
              </Icon>
            </SideNavigationIcon>
            <SideNavigationLabel>Returns</SideNavigationLabel>
            <SideNavigationCount>7</SideNavigationCount>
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
        <SideNavigationItem value="reports">
          <SideNavigationLink href="#reports">
            <SideNavigationIcon>
              <Icon>
                <Glyph name="file-spreadsheet" />
              </Icon>
            </SideNavigationIcon>
            <SideNavigationLabel>Reports</SideNavigationLabel>
          </SideNavigationLink>
        </SideNavigationItem>
      </SideNavigationList>
    </SideNavigation>
  );
}
