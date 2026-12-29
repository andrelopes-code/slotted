import { Container } from '@slotted/react/container';
import { Fab, FabAction, FabActions, FabButton, FabIcon, FabLabel } from '@slotted/react/fab';
import { Glyph, Icon } from '@slotted/react/icon';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Text } from '@slotted/react/typography';

export default function FabLinks() {
  return (
    <div>
      <PageHeader material size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Reports</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <Text style={{ paddingBlock: 'var(--slotted-space-6)' }}>
          Each report opens at an address of its own, so it can be shared and reopened.
        </Text>
      </Container>

      <Fab placement="bottom-start" tone="secondary">
        <FabButton href="#price-list">
          <FabIcon>
            <Icon>
              <Glyph name="download" />
            </Icon>
          </FabIcon>
          <FabLabel>Price list</FabLabel>
        </FabButton>
      </Fab>

      <Fab>
        <FabButton>
          <FabIcon>
            <Icon>
              <Glyph name="plus" />
            </Icon>
          </FabIcon>
          <FabLabel>New report</FabLabel>
        </FabButton>

        <FabActions>
          <FabAction href="#sales">
            <FabIcon>
              <Icon>
                <Glyph name="trending-up" />
              </Icon>
            </FabIcon>
            <FabLabel>Sales</FabLabel>
          </FabAction>
          <FabAction href="#payroll" render={(props) => <a {...props} data-router="payroll" />}>
            <FabIcon>
              <Icon>
                <Glyph name="calendar" />
              </Icon>
            </FabIcon>
            <FabLabel>Payroll</FabLabel>
          </FabAction>
        </FabActions>
      </Fab>
    </div>
  );
}
