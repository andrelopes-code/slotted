import { useState } from 'react';

import { Container } from '@slotted/react/container';
import { Fab, FabButton, FabIcon, FabLabel } from '@slotted/react/fab';
import type { FabPlacement } from '@slotted/react/fab';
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

const STOPS = Array.from({ length: 16 }, (_, index) => ({
  id: index + 1,
  street: `${120 + index * 14} Harbor Street`,
  window: `${8 + (index % 9)}:00 to ${9 + (index % 9)}:00`,
  parcels: `${2 + (index % 4)} parcels`,
}));

export default function FabMovable() {
  /* One word to keep: an application stores it with the reader's other choices. */
  const [placement, setPlacement] = useState<FabPlacement>('bottom-end');

  return (
    <div style={{ paddingBlockEnd: 'var(--slotted-fab-clearance)' }}>
      <PageHeader material size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Route 12</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <List aria-label="Stops" fill="inset" inset variant="ruled">
          {STOPS.map((entry) => (
            <ListItem key={entry.id}>
              <ListItemContent>
                <ListItemBody>
                  <ListItemLabel>{entry.street}</ListItemLabel>
                  <ListItemDescription>{entry.window}</ListItemDescription>
                </ListItemBody>
                <ListItemEnd>{entry.parcels}</ListItemEnd>
              </ListItemContent>
            </ListItem>
          ))}
        </List>
      </Container>

      <Fab extended={false} movable placement={placement} onPlacementChange={setPlacement}>
        <FabButton>
          <FabIcon>
            <Icon>
              <Glyph name="mic" />
            </Icon>
          </FabIcon>
          <FabLabel>Talk to dispatch</FabLabel>
        </FabButton>
      </Fab>
    </div>
  );
}
