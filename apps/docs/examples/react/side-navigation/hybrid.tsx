import { Glyph, Icon } from '@slotted/react/icon';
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

export default function SideNavigationHybrid() {
  return (
    <SideNavigation defaultValue="sales-summary" defaultExpanded={['reports', 'margin']}>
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
        <SideNavigationItem value="reports">
          <SideNavigationLink href="#reports">
            <SideNavigationIcon>
              <Icon>
                <Glyph name="file-spreadsheet" />
              </Icon>
            </SideNavigationIcon>
            <SideNavigationLabel>Reports</SideNavigationLabel>
          </SideNavigationLink>
          <SideNavigationTrigger />
          <SideNavigationGroup>
            <SideNavigationItem value="sales-summary">
              <SideNavigationLink href="#sales-summary">
                <SideNavigationLabel>Sales summary</SideNavigationLabel>
              </SideNavigationLink>
            </SideNavigationItem>
            <SideNavigationItem value="margin">
              <SideNavigationLink href="#margin">
                <SideNavigationLabel>Margin analysis</SideNavigationLabel>
              </SideNavigationLink>
              <SideNavigationTrigger />
              <SideNavigationGroup>
                <SideNavigationItem value="margin-by-product">
                  <SideNavigationLink href="#margin-by-product">
                    <SideNavigationLabel>By product</SideNavigationLabel>
                  </SideNavigationLink>
                </SideNavigationItem>
                <SideNavigationItem value="margin-by-region">
                  <SideNavigationLink href="#margin-by-region">
                    <SideNavigationLabel>By region</SideNavigationLabel>
                  </SideNavigationLink>
                </SideNavigationItem>
                <SideNavigationItem value="margin-by-carrier">
                  <SideNavigationLink href="#margin-by-carrier">
                    <SideNavigationLabel>By carrier</SideNavigationLabel>
                  </SideNavigationLink>
                  <SideNavigationTrigger />
                  <SideNavigationGroup>
                    <SideNavigationItem value="carrier-ground">
                      <SideNavigationLink href="#carrier-ground">
                        <SideNavigationLabel>Ground</SideNavigationLabel>
                      </SideNavigationLink>
                    </SideNavigationItem>
                    <SideNavigationItem value="carrier-air">
                      <SideNavigationLink href="#carrier-air">
                        <SideNavigationLabel>Air freight</SideNavigationLabel>
                      </SideNavigationLink>
                    </SideNavigationItem>
                  </SideNavigationGroup>
                </SideNavigationItem>
              </SideNavigationGroup>
            </SideNavigationItem>
            <SideNavigationItem value="forecast">
              <SideNavigationLink href="#forecast">
                <SideNavigationLabel>Demand forecast</SideNavigationLabel>
              </SideNavigationLink>
            </SideNavigationItem>
          </SideNavigationGroup>
        </SideNavigationItem>
      </SideNavigationList>
    </SideNavigation>
  );
}
