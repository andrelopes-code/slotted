import { Glyph, Icon } from '@slotted/react/icon';
import {
  SideNavigation,
  SideNavigationDescription,
  SideNavigationGroup,
  SideNavigationIcon,
  SideNavigationItem,
  SideNavigationLabel,
  SideNavigationLink,
  SideNavigationList,
  SideNavigationTrigger,
} from '@slotted/react/side-navigation';

export default function SideNavigationStates() {
  return (
    <SideNavigation defaultValue="late" defaultExpanded={['orders']}>
      <SideNavigationList>
        <SideNavigationItem value="overview">
          <SideNavigationLink href="#overview">
            <SideNavigationIcon>
              <Icon>
                <Glyph name="trending-up" />
              </Icon>
            </SideNavigationIcon>
            <SideNavigationLabel>Overview</SideNavigationLabel>
            <SideNavigationDescription>Today at all warehouses</SideNavigationDescription>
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
        <SideNavigationItem value="billing" disabled>
          <SideNavigationLink href="#billing">
            <SideNavigationIcon>
              <Icon>
                <Glyph name="file-text" />
              </Icon>
            </SideNavigationIcon>
            <SideNavigationLabel>Billing</SideNavigationLabel>
            <SideNavigationDescription>Available on the Team plan</SideNavigationDescription>
          </SideNavigationLink>
        </SideNavigationItem>
        <SideNavigationItem value="integrations" disabled>
          <SideNavigationTrigger>
            <SideNavigationIcon>
              <Icon>
                <Glyph name="pin" />
              </Icon>
            </SideNavigationIcon>
            <SideNavigationLabel>Integrations</SideNavigationLabel>
          </SideNavigationTrigger>
          <SideNavigationGroup>
            <SideNavigationItem value="carriers">
              <SideNavigationLink href="#carriers">
                <SideNavigationLabel>Carriers</SideNavigationLabel>
              </SideNavigationLink>
            </SideNavigationItem>
          </SideNavigationGroup>
        </SideNavigationItem>
      </SideNavigationList>
    </SideNavigation>
  );
}
