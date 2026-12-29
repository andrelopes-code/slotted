import { Container } from '@slotted/react/container';
import { Fab, FabBackToTop, FabButton, FabIcon, FabLabel } from '@slotted/react/fab';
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

const EVENTS = ['Packed in Reno', 'Left the dock', 'Delivered', 'Payment received'];

const HISTORY = Array.from({ length: 60 }, (_, index) => ({
  id: `NW-${21210 - index * 13}`,
  event: EVENTS[index % EVENTS.length],
  when: index < 8 ? `${index + 1} h ago` : `${Math.ceil(index / 8) + 1} days ago`,
}));

export default function FabBackToTopExample() {
  return (
    <div style={{ paddingBlockEnd: 'var(--slotted-fab-clearance)' }}>
      <PageHeader material size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>History</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <List aria-label="History" fill="inset" inset variant="ruled">
          {HISTORY.map((entry) => (
            <ListItem key={entry.id}>
              <ListItemContent>
                <ListItemBody>
                  <ListItemLabel>{entry.id}</ListItemLabel>
                  <ListItemDescription>{entry.event}</ListItemDescription>
                </ListItemBody>
                <ListItemEnd>{entry.when}</ListItemEnd>
              </ListItemContent>
            </ListItem>
          ))}
        </List>
      </Container>

      <Fab>
        <FabBackToTop />
        <FabButton>
          <FabIcon>
            <Icon>
              <Glyph name="download" />
            </Icon>
          </FabIcon>
          <FabLabel>Export</FabLabel>
        </FabButton>
      </Fab>
    </div>
  );
}
