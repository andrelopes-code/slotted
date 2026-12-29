import { useState } from 'react';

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
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';

const CARRIERS = [
  { name: 'UPS Ground', note: 'Pickup at 16:30', parcels: '18 parcels' },
  { name: 'FedEx Express', note: 'Pickup at 17:00', parcels: '7 parcels' },
  { name: 'DHL Freight', note: 'Pickup tomorrow', parcels: '2 pallets' },
];

export default function FabLoading() {
  const [loading, setLoading] = useState(false);

  function handleRefresh() {
    setLoading(true);
    setTimeout(() => setLoading(false), 2400);
  }

  return (
    <div>
      <PageHeader material size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Pickups</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <List aria-label="Pickups" fill="inset" inset variant="ruled">
          {CARRIERS.map((entry) => (
            <ListItem key={entry.name}>
              <ListItemContent>
                <ListItemBody>
                  <ListItemLabel>{entry.name}</ListItemLabel>
                  <ListItemDescription>{entry.note}</ListItemDescription>
                </ListItemBody>
                <ListItemEnd>{entry.parcels}</ListItemEnd>
              </ListItemContent>
            </ListItem>
          ))}
        </List>
      </Container>

      <Fab>
        <FabButton loading={loading} onClick={handleRefresh}>
          <FabIcon>
            <Icon>
              <Glyph name="rotate-cw" />
            </Icon>
          </FabIcon>
          <FabLabel>Refresh</FabLabel>
        </FabButton>
      </Fab>
    </div>
  );
}
