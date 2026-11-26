import { Badge } from '@slotted/react/badge';
import { Glyph, Icon } from '@slotted/react/icon';
import {
  SideNavigation,
  SideNavigationCount,
  SideNavigationEnd,
  SideNavigationGroup,
  SideNavigationIcon,
  SideNavigationItem,
  SideNavigationLabel,
  SideNavigationLink,
  SideNavigationList,
  SideNavigationTrigger,
} from '@slotted/react/side-navigation';

export default function SideNavigationGroups() {
  return (
    <SideNavigation defaultExpanded={['orders']}>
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
            <SideNavigationCount>128</SideNavigationCount>
          </SideNavigationTrigger>
          <SideNavigationGroup>
            <SideNavigationItem value="all-orders">
              <SideNavigationLink href="#all-orders">
                <SideNavigationLabel>All orders</SideNavigationLabel>
              </SideNavigationLink>
            </SideNavigationItem>
            <SideNavigationItem value="awaiting-pickup">
              <SideNavigationLink href="#awaiting-pickup">
                <SideNavigationLabel>Awaiting pickup</SideNavigationLabel>
                <SideNavigationCount>14</SideNavigationCount>
              </SideNavigationLink>
            </SideNavigationItem>
            <SideNavigationItem value="late">
              <SideNavigationLink href="#late">
                <SideNavigationLabel>Late</SideNavigationLabel>
                <SideNavigationEnd>
                  <Badge tone="danger" size="sm">
                    3
                  </Badge>
                </SideNavigationEnd>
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
                <SideNavigationCount>5</SideNavigationCount>
              </SideNavigationLink>
            </SideNavigationItem>
            <SideNavigationItem value="cycle-counts">
              <SideNavigationLink href="#cycle-counts">
                <SideNavigationLabel>Cycle counts</SideNavigationLabel>
              </SideNavigationLink>
            </SideNavigationItem>
          </SideNavigationGroup>
        </SideNavigationItem>
      </SideNavigationList>
    </SideNavigation>
  );
}
