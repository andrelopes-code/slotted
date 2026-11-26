import { Grid } from '@slotted/react/grid';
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
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function SideNavigationContent() {
  return (
    <Grid columns={3} gap={4}>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          truncate="end"
        </Text>
        <SideNavigation truncate="end" aria-label="Cut at end" defaultValue="september">
          <SideNavigationList>
            <SideNavigationItem value="config">
              <SideNavigationLink href="#config">
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="pencil" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>
                  Organization and integrations settings for the Tacoma warehouse
                </SideNavigationLabel>
                <SideNavigationCount>120</SideNavigationCount>
              </SideNavigationLink>
            </SideNavigationItem>
            <SideNavigationItem value="september">
              <SideNavigationLink href="#september">
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="file-text" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>Monthly report · September 2026</SideNavigationLabel>
              </SideNavigationLink>
            </SideNavigationItem>
            <SideNavigationItem value="october">
              <SideNavigationLink href="#october">
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="file-text" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>Monthly report · October 2026</SideNavigationLabel>
                <SideNavigationCount>4</SideNavigationCount>
              </SideNavigationLink>
            </SideNavigationItem>
            <SideNavigationItem value="url">
              <SideNavigationLink href="#url">
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="pin" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>
                  https://northwind.example/reports/2026/monthly
                </SideNavigationLabel>
              </SideNavigationLink>
            </SideNavigationItem>
            <SideNavigationItem value="customers">
              <SideNavigationLink href="#customers">
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="person" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>العملاء</SideNavigationLabel>
              </SideNavigationLink>
            </SideNavigationItem>
          </SideNavigationList>
        </SideNavigation>
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          truncate="middle"
        </Text>
        <SideNavigation truncate="middle" aria-label="Cut at middle" defaultValue="september">
          <SideNavigationList>
            <SideNavigationItem value="config">
              <SideNavigationLink href="#config">
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="pencil" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>
                  Organization and integrations settings for the Tacoma warehouse
                </SideNavigationLabel>
                <SideNavigationCount>120</SideNavigationCount>
              </SideNavigationLink>
            </SideNavigationItem>
            <SideNavigationItem value="september">
              <SideNavigationLink href="#september">
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="file-text" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>Monthly report · September 2026</SideNavigationLabel>
              </SideNavigationLink>
            </SideNavigationItem>
            <SideNavigationItem value="october">
              <SideNavigationLink href="#october">
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="file-text" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>Monthly report · October 2026</SideNavigationLabel>
                <SideNavigationCount>4</SideNavigationCount>
              </SideNavigationLink>
            </SideNavigationItem>
            <SideNavigationItem value="url">
              <SideNavigationLink href="#url">
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="pin" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>
                  https://northwind.example/reports/2026/monthly
                </SideNavigationLabel>
              </SideNavigationLink>
            </SideNavigationItem>
            <SideNavigationItem value="customers">
              <SideNavigationLink href="#customers">
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="person" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>العملاء</SideNavigationLabel>
              </SideNavigationLink>
            </SideNavigationItem>
          </SideNavigationList>
        </SideNavigation>
      </Stack>
      <Stack gap={2}>
        <Text size="sm" tone="muted">
          truncate="none"
        </Text>
        <SideNavigation truncate="none" aria-label="Cut at none" defaultValue="september">
          <SideNavigationList>
            <SideNavigationItem value="config">
              <SideNavigationLink href="#config">
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="pencil" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>
                  Organization and integrations settings for the Tacoma warehouse
                </SideNavigationLabel>
                <SideNavigationCount>120</SideNavigationCount>
              </SideNavigationLink>
            </SideNavigationItem>
            <SideNavigationItem value="september">
              <SideNavigationLink href="#september">
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="file-text" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>Monthly report · September 2026</SideNavigationLabel>
              </SideNavigationLink>
            </SideNavigationItem>
            <SideNavigationItem value="october">
              <SideNavigationLink href="#october">
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="file-text" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>Monthly report · October 2026</SideNavigationLabel>
                <SideNavigationCount>4</SideNavigationCount>
              </SideNavigationLink>
            </SideNavigationItem>
            <SideNavigationItem value="url">
              <SideNavigationLink href="#url">
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="pin" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>
                  https://northwind.example/reports/2026/monthly
                </SideNavigationLabel>
              </SideNavigationLink>
            </SideNavigationItem>
            <SideNavigationItem value="customers">
              <SideNavigationLink href="#customers">
                <SideNavigationIcon>
                  <Icon>
                    <Glyph name="person" />
                  </Icon>
                </SideNavigationIcon>
                <SideNavigationLabel>العملاء</SideNavigationLabel>
              </SideNavigationLink>
            </SideNavigationItem>
          </SideNavigationList>
        </SideNavigation>
      </Stack>
    </Grid>
  );
}
