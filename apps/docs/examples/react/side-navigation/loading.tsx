import { Glyph, Icon } from '@slotted/react/icon';
import {
  SideNavigation,
  SideNavigationGroup,
  SideNavigationIcon,
  SideNavigationItem,
  SideNavigationLabel,
  SideNavigationLink,
  SideNavigationList,
  SideNavigationSkeleton,
  SideNavigationTrigger,
} from '@slotted/react/side-navigation';

export default function SideNavigationLoading() {
  return (
    <SideNavigation aria-busy="true" defaultValue="overview" defaultExpanded={['orders']}>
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
          <SideNavigationGroup aria-busy="true">
            <SideNavigationSkeleton labelSize="50%" />
            <SideNavigationSkeleton labelSize="65%" />
          </SideNavigationGroup>
        </SideNavigationItem>
        <SideNavigationSkeleton labelSize="55%" />
        <SideNavigationSkeleton labelSize="70%" />
        <SideNavigationSkeleton labelSize="45%" />
      </SideNavigationList>
    </SideNavigation>
  );
}
