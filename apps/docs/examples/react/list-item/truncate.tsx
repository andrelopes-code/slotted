import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemBody,
  ListItemContent,
  ListItemDescription,
  ListItemEnd,
  ListItemLabel,
} from '@slotted/react/list-item';
import { Stack } from '@slotted/react/stack';

const TITLE = 'Freight reconciliation for the Reno, Columbus and Savannah warehouses';
const TRACKING = 'Tracking 1Z999AA10123456784-RENO-DOCK3-PALLET-0042';

export default function ListItemTruncateExample() {
  return (
    <Stack gap={3}>
      <List aria-label="Wrapped" variant="framed">
        <ListItem>
          <ListItemContent>
            <ListItemBody>
              <ListItemLabel>{TITLE}</ListItemLabel>
              <ListItemDescription>{TRACKING}</ListItemDescription>
            </ListItemBody>
            <ListItemEnd>Nov 3</ListItemEnd>
          </ListItemContent>
        </ListItem>
      </List>
      <List aria-label="Truncated" variant="framed">
        <ListItem truncate>
          <ListItemContent>
            <ListItemBody>
              <ListItemLabel>{TITLE}</ListItemLabel>
              <ListItemDescription>{TRACKING}</ListItemDescription>
            </ListItemBody>
            <ListItemEnd>Nov 3</ListItemEnd>
          </ListItemContent>
        </ListItem>
      </List>
    </Stack>
  );
}
