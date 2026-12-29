import { useState } from 'react';

import { Container } from '@slotted/react/container';
import { Fab, FabButton, FabIcon, FabLabel } from '@slotted/react/fab';
import { Glyph, Icon } from '@slotted/react/icon';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemActions,
  ListItemBody,
  ListItemContent,
  ListItemDescription,
  ListItemLabel,
} from '@slotted/react/list-item';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Switch } from '@slotted/react/switch';

const PRODUCTS = ['Oat milk', 'Cold brew', 'Paper cups', 'Raw sugar', 'Filter 02', 'Cocoa nibs'];

const ALERTS = Array.from({ length: 30 }, (_, index) => ({
  id: `SKU-${3100 + index * 7}`,
  product: PRODUCTS[index % PRODUCTS.length]!,
  below: 12 + ((index * 5) % 40),
}));

export default function FabHideOnScroll() {
  const [muted, setMuted] = useState<string[]>(['SKU-3114']);

  function handleChange(id: string, on: boolean) {
    setMuted((current) => (on ? current.filter((entry) => entry !== id) : [...current, id]));
  }

  return (
    <div style={{ paddingBlockEnd: 'var(--slotted-fab-clearance)' }}>
      <PageHeader material size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Stock alerts</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <List aria-label="Stock alerts" fill="inset" inset variant="ruled">
          {ALERTS.map((alert) => (
            <ListItem key={alert.id}>
              <ListItemContent>
                <ListItemBody>
                  <ListItemLabel>{alert.product}</ListItemLabel>
                  <ListItemDescription>
                    {alert.id}, below {alert.below} units
                  </ListItemDescription>
                </ListItemBody>
              </ListItemContent>
              <ListItemActions>
                <Switch
                  aria-label={`Alert for ${alert.product}, ${alert.id}`}
                  checked={!muted.includes(alert.id)}
                  onCheckedChange={(on) => handleChange(alert.id, on)}
                />
              </ListItemActions>
            </ListItem>
          ))}
        </List>
      </Container>

      <Fab hideOnScroll>
        <FabButton>
          <FabIcon>
            <Icon>
              <Glyph name="plus" />
            </Icon>
          </FabIcon>
          <FabLabel>New alert</FabLabel>
        </FabButton>
      </Fab>
    </div>
  );
}
