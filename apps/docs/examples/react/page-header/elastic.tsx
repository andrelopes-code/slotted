import { IconButton } from '@slotted/react/button';
import { Container } from '@slotted/react/container';
import { Glyph, Icon } from '@slotted/react/icon';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemBody,
  ListItemDescription,
  ListItemEnd,
  ListItemLabel,
  ListItemLink,
} from '@slotted/react/list-item';
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderHeading,
  PageHeaderSearch,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { TextField } from '@slotted/react/text-field';

const CARRIERS = ['Pacific Cold Chain', 'Harbor Freight', 'Summit Logistics', 'Cascade Express'];
const ROUTES = ['Seattle to Reno', 'Portland to Boise', 'Oakland to Denver', 'Tacoma to Salt Lake'];

const SHIPMENTS = Array.from({ length: 40 }, (_, index) => ({
  id: `SH-${88213 + index * 7}`,
  carrier: CARRIERS[index % CARRIERS.length],
  route: ROUTES[index % ROUTES.length],
  pallets: 4 + ((index * 5) % 19),
}));

export default function PageHeaderElastic() {
  return (
    <div>
      <PageHeader elastic material size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Shipments</PageHeaderHeading>
            </PageHeaderTitle>
            <PageHeaderActions>
              <IconButton aria-label="New shipment" variant="ghost">
                <Glyph name="plus" />
              </IconButton>
            </PageHeaderActions>
          </PageHeaderTitleRow>
          <PageHeaderSearch>
            <TextField
              aria-label="Search shipments"
              placeholder="Search shipments"
              start={
                <Icon>
                  <Glyph name="search" />
                </Icon>
              }
              type="search"
            />
          </PageHeaderSearch>
        </PageHeaderTitleArea>
      </PageHeader>
      <Container>
        <List aria-label="Shipments" fill="inset" inset variant="ruled">
          {SHIPMENTS.map((shipment) => (
            <ListItem key={shipment.id}>
              <ListItemLink href={`#${shipment.id}`}>
                <ListItemBody>
                  <ListItemLabel>{shipment.id}</ListItemLabel>
                  <ListItemDescription>
                    {shipment.carrier} · {shipment.route}
                  </ListItemDescription>
                </ListItemBody>
                <ListItemEnd>{shipment.pallets} pallets</ListItemEnd>
              </ListItemLink>
            </ListItem>
          ))}
        </List>
      </Container>
    </div>
  );
}
