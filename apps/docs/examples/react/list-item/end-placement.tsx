import { Grid } from '@slotted/react/grid';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemBody,
  ListItemContent,
  ListItemEnd,
  ListItemLabel,
} from '@slotted/react/list-item';

export default function ListItemEndPlacementExample() {
  return (
    <Grid columns={2} gap={3} minItemWidth="xs">
      <List aria-label="Metadata under the title" variant="framed">
        <ListItem endPlacement="auto">
          <ListItemContent>
            <ListItemBody>
              <ListItemLabel>Invoice INV-3081</ListItemLabel>
            </ListItemBody>
            <ListItemEnd>$4,280.00</ListItemEnd>
          </ListItemContent>
        </ListItem>
      </List>
      <List aria-label="Metadata beside the title" variant="framed">
        <ListItem endPlacement="beside">
          <ListItemContent>
            <ListItemBody>
              <ListItemLabel>Invoice INV-3082</ListItemLabel>
            </ListItemBody>
            <ListItemEnd>$912.40</ListItemEnd>
          </ListItemContent>
        </ListItem>
      </List>
    </Grid>
  );
}
