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

const CUSTOMERS = ['Harbor Coffee', 'Pine & Salt', 'Vale Studio', 'Orchard Foods', 'Metro Supply'];

const ORDERS = Array.from({ length: 32 }, (_, index) => ({
  id: `NW-${20418 + index * 13}`,
  customer: CUSTOMERS[index % CUSTOMERS.length],
  total: `$${(128 + ((index * 217) % 1900)).toLocaleString('en-US')}.00`,
}));

export default function FabBasic() {
  const [orders, setOrders] = useState(ORDERS);

  function handleCreate() {
    const id = `NW-${20405 - (orders.length - ORDERS.length) * 13}`;
    setOrders([{ id, customer: 'Harbor Coffee', total: '$0.00' }, ...orders]);
  }

  return (
    <div style={{ paddingBlockEnd: 'var(--slotted-fab-clearance)' }}>
      <PageHeader material size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Orders</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <List aria-label="Orders" fill="inset" inset variant="ruled">
          {orders.map((order) => (
            <ListItem key={order.id}>
              <ListItemContent>
                <ListItemBody>
                  <ListItemLabel>{order.id}</ListItemLabel>
                  <ListItemDescription>{order.customer}</ListItemDescription>
                </ListItemBody>
                <ListItemEnd>{order.total}</ListItemEnd>
              </ListItemContent>
            </ListItem>
          ))}
        </List>
      </Container>

      <Fab>
        <FabButton onClick={handleCreate}>
          <FabIcon>
            <Icon>
              <Glyph name="plus" />
            </Icon>
          </FabIcon>
          <FabLabel>New order</FabLabel>
        </FabButton>
      </Fab>
    </div>
  );
}
