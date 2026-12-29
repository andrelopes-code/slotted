import { useState } from 'react';

import { Container } from '@slotted/react/container';
import { Fab, FabAction, FabActions, FabButton, FabIcon, FabLabel } from '@slotted/react/fab';
import { Glyph, Icon } from '@slotted/react/icon';
import type { GlyphName } from '@slotted/react/icon';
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

const KINDS: { label: string; glyph: GlyphName }[] = [
  { label: 'Import file', glyph: 'upload' },
  { label: 'Reminder', glyph: 'bell' },
  { label: 'Invoice', glyph: 'file-text' },
  { label: 'Order', glyph: 'inbox' },
];
const EVENTS = ['Packed in Reno', 'Left the dock', 'Delivered', 'Payment received'];

const ACTIVITY = Array.from({ length: 24 }, (_, index) => ({
  id: 24 - index,
  title: `NW-${20418 + index * 13}`,
  event: EVENTS[index % EVENTS.length],
  when: `${2 + index * 6} min ago`,
}));

export default function FabActionsExample() {
  const [activity, setActivity] = useState(ACTIVITY);

  function handleCreate(title: string) {
    setActivity([
      { id: activity.length + 1, title, event: 'Draft created', when: 'now' },
      ...activity,
    ]);
  }

  return (
    <div style={{ paddingBlockEnd: 'var(--slotted-fab-clearance)' }}>
      <PageHeader material size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Today</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <List aria-label="Activity" fill="inset" inset variant="ruled">
          {activity.map((entry) => (
            <ListItem key={entry.id}>
              <ListItemContent>
                <ListItemBody>
                  <ListItemLabel>{entry.title}</ListItemLabel>
                  <ListItemDescription>{entry.event}</ListItemDescription>
                </ListItemBody>
                <ListItemEnd>{entry.when}</ListItemEnd>
              </ListItemContent>
            </ListItem>
          ))}
        </List>
      </Container>

      <Fab>
        <FabButton>
          <FabIcon>
            <Icon>
              <Glyph name="plus" />
            </Icon>
          </FabIcon>
          <FabLabel>Create</FabLabel>
        </FabButton>

        <FabActions scrim>
          {KINDS.map(({ label, glyph }) => (
            <FabAction key={label} onClick={() => handleCreate(label)}>
              <FabIcon>
                <Icon>
                  <Glyph name={glyph} />
                </Icon>
              </FabIcon>
              <FabLabel>{label}</FabLabel>
            </FabAction>
          ))}
        </FabActions>
      </Fab>
    </div>
  );
}
