import { Badge } from '@slotted/react/badge';
import { Glyph, Icon } from '@slotted/react/icon';
import { Inline } from '@slotted/react/inline';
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

export default function SideNavigationCompact() {
  return (
    <Inline gap={8}>
      <SideNavigation mode="compact" defaultValue="orders" aria-label="Rail">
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
              <SideNavigationEnd>
                <Badge tone="warning" size="sm">
                  7
                </Badge>
              </SideNavigationEnd>
            </SideNavigationLink>
          </SideNavigationItem>
          <SideNavigationItem value="reports">
            <SideNavigationTrigger>
              <SideNavigationIcon>
                <Icon>
                  <Glyph name="file-spreadsheet" />
                </Icon>
              </SideNavigationIcon>
              <SideNavigationLabel>Reports</SideNavigationLabel>
            </SideNavigationTrigger>
            <SideNavigationGroup>
              <SideNavigationItem value="sales-summary">
                <SideNavigationLink href="#sales-summary">
                  <SideNavigationLabel>Sales summary</SideNavigationLabel>
                </SideNavigationLink>
              </SideNavigationItem>
              <SideNavigationItem value="margin-analysis">
                <SideNavigationLink href="#margin-analysis">
                  <SideNavigationLabel>Margin analysis</SideNavigationLabel>
                </SideNavigationLink>
              </SideNavigationItem>
            </SideNavigationGroup>
          </SideNavigationItem>
        </SideNavigationList>
      </SideNavigation>
      <SideNavigation mode="expanded" defaultValue="orders" aria-label="Labelled column">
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
              <SideNavigationEnd>
                <Badge tone="warning" size="sm">
                  7
                </Badge>
              </SideNavigationEnd>
            </SideNavigationLink>
          </SideNavigationItem>
          <SideNavigationItem value="reports">
            <SideNavigationTrigger>
              <SideNavigationIcon>
                <Icon>
                  <Glyph name="file-spreadsheet" />
                </Icon>
              </SideNavigationIcon>
              <SideNavigationLabel>Reports</SideNavigationLabel>
            </SideNavigationTrigger>
            <SideNavigationGroup>
              <SideNavigationItem value="sales-summary">
                <SideNavigationLink href="#sales-summary">
                  <SideNavigationLabel>Sales summary</SideNavigationLabel>
                </SideNavigationLink>
              </SideNavigationItem>
              <SideNavigationItem value="margin-analysis">
                <SideNavigationLink href="#margin-analysis">
                  <SideNavigationLabel>Margin analysis</SideNavigationLabel>
                </SideNavigationLink>
              </SideNavigationItem>
            </SideNavigationGroup>
          </SideNavigationItem>
        </SideNavigationList>
      </SideNavigation>
    </Inline>
  );
}
