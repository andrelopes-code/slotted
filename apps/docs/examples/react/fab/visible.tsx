import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Container } from '@slotted/react/container';
import { Fab, FabButton, FabIcon, FabLabel } from '@slotted/react/fab';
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
  PageHeaderActions,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';

const DRAFTS = [
  { id: 'D-118', title: 'Spring wholesale list', edited: 'Edited today' },
  { id: 'D-117', title: 'Return policy', edited: 'Edited yesterday' },
  { id: 'D-114', title: 'Reno dock schedule', edited: 'Edited March 2' },
  { id: 'D-109', title: 'Supplier onboarding', edited: 'Edited February 27' },
  { id: 'D-101', title: 'Holiday hours', edited: 'Edited February 11' },
];

export default function FabVisible() {
  const [editing, setEditing] = useState(false);

  return (
    <div>
      <PageHeader material size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Drafts</PageHeaderHeading>
            </PageHeaderTitle>
            <PageHeaderActions>
              <Button size="sm" variant="ghost" onClick={() => setEditing(!editing)}>
                {editing ? 'Done' : 'Select'}
              </Button>
            </PageHeaderActions>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <List aria-label="Drafts" fill="inset" inset variant="ruled">
          {DRAFTS.map((entry) => (
            <ListItem key={entry.id}>
              <ListItemContent>
                <ListItemBody>
                  <ListItemLabel>{entry.title}</ListItemLabel>
                  <ListItemDescription>{entry.edited}</ListItemDescription>
                </ListItemBody>
                <ListItemEnd>{entry.id}</ListItemEnd>
              </ListItemContent>
            </ListItem>
          ))}
        </List>
      </Container>

      <Fab visible={!editing}>
        <FabButton>
          <FabIcon>
            <Icon>
              <Glyph name="pencil" />
            </Icon>
          </FabIcon>
          <FabLabel>Write</FabLabel>
        </FabButton>
      </Fab>
    </div>
  );
}
