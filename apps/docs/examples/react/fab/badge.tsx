import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Container } from '@slotted/react/container';
import { Fab, FabBadge, FabButton, FabIcon, FabLabel } from '@slotted/react/fab';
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
import { VisuallyHidden } from '@slotted/react/visually-hidden';

const PRODUCTS = [
  { sku: 'SKU-3100', name: 'Oat milk', price: '$42.00 per case' },
  { sku: 'SKU-3107', name: 'Cold brew', price: '$58.00 per case' },
  { sku: 'SKU-3114', name: 'Paper cups', price: '$31.50 per box' },
  { sku: 'SKU-3121', name: 'Raw sugar', price: '$19.00 per bag' },
  { sku: 'SKU-3128', name: 'Filter 02', price: '$12.00 per pack' },
];

export default function FabBadgeExample() {
  const [count, setCount] = useState(3);

  return (
    <div>
      <PageHeader material size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Catalog</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <List aria-label="Catalog" fill="inset" inset variant="ruled">
          {PRODUCTS.map((product) => (
            <ListItem key={product.sku}>
              <ListItemContent>
                <ListItemBody>
                  <ListItemLabel>{product.name}</ListItemLabel>
                  <ListItemDescription>{product.price}</ListItemDescription>
                </ListItemBody>
              </ListItemContent>
              <ListItemActions>
                <Button
                  aria-label={`Add ${product.name}`}
                  size="sm"
                  variant="outline"
                  onClick={() => setCount(count + 1)}
                >
                  Add
                </Button>
              </ListItemActions>
            </ListItem>
          ))}
        </List>
      </Container>

      <Fab extended={false}>
        <FabButton onClick={() => setCount(0)}>
          <FabIcon>
            <Icon>
              <Glyph name="inbox" />
            </Icon>
          </FabIcon>
          <FabLabel>Review order</FabLabel>
          <FabBadge count={count}>
            <VisuallyHidden>items</VisuallyHidden>
          </FabBadge>
        </FabButton>
      </Fab>
    </div>
  );
}
