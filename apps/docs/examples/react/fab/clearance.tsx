import { Container } from '@slotted/react/container';
import { Fab, FabButton, FabIcon, FabLabel, useFabClearance } from '@slotted/react/fab';
import { Glyph, Icon } from '@slotted/react/icon';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemBody,
  ListItemContent,
  ListItemDescription,
  ListItemEnd,
  ListItemLabel,
} from '@slotted/react/list-item';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Text } from '@slotted/react/typography';

const LINES = Array.from({ length: 14 }, (_, index) => ({
  id: index + 1,
  product: ['Oat milk', 'Cold brew', 'Paper cups', 'Raw sugar'][index % 4],
  quantity: `${2 + (index % 5)} cases`,
  total: `$${84 + index * 17}.00`,
}));

export default function FabClearance() {
  const clearance = useFabClearance();

  return (
    <div style={{ paddingBlockEnd: clearance }}>
      <PageHeader material size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Order NW-20418</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <List aria-label="Lines" fill="inset" inset variant="ruled">
          {LINES.map((entry) => (
            <ListItem key={entry.id}>
              <ListItemContent>
                <ListItemBody>
                  <ListItemLabel>{entry.product}</ListItemLabel>
                  <ListItemDescription>{entry.quantity}</ListItemDescription>
                </ListItemBody>
                <ListItemEnd>{entry.total}</ListItemEnd>
              </ListItemContent>
            </ListItem>
          ))}
        </List>
        <Text size="sm" tone="muted" style={{ paddingBlockStart: 'var(--slotted-space-5)' }}>
          The list ends {clearance} pixels above the edge.
        </Text>
      </Container>

      <Fab>
        <FabButton>
          <FabIcon>
            <Icon>
              <Glyph name="plus" />
            </Icon>
          </FabIcon>
          <FabLabel>Add a line</FabLabel>
        </FabButton>
      </Fab>
    </div>
  );
}
