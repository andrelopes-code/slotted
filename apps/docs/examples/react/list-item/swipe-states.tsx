import { IconButton } from '@slotted/react/button';
import { Glyph } from '@slotted/react/icon';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemActions,
  ListItemBody,
  ListItemButton,
  ListItemDescription,
  ListItemLabel,
  ListItemSwipe,
  ListItemSwipeAction,
} from '@slotted/react/list-item';
import type { ListItemProps } from '@slotted/react/list-item';
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@slotted/react/menu';

const REPORTS: { name: string; note: string; state?: ListItemProps; shared?: boolean }[] = [
  { name: 'Stock by aisle', note: 'Updated at 09:40' },
  { name: 'Orders of the week', note: 'Selected', state: { selected: true } },
  { name: 'Carrier costs', note: 'The one on screen', state: { current: 'page' } },
  { name: 'Returns', note: 'Shared, so it cannot be deleted', shared: true },
  { name: 'Margins', note: 'Exporting', state: { loading: true } },
  { name: 'Payroll', note: 'No access', state: { disabled: true } },
];

export default function ListItemSwipeStates() {
  return (
    <List aria-label="Reports" size="lg" variant="ruled">
      {REPORTS.map(({ name, note, state, shared = false }) => (
        <ListItem key={name} truncate {...state}>
          <ListItemButton>
            <ListItemBody>
              <ListItemLabel>{name}</ListItemLabel>
              <ListItemDescription>{note}</ListItemDescription>
            </ListItemBody>
          </ListItemButton>

          <ListItemActions>
            <Menu align="end">
              <MenuTrigger
                render={(props) => (
                  <IconButton
                    {...props}
                    aria-label={`Actions for ${name}`}
                    disabled={state?.disabled === true || state?.loading === true}
                    size="sm"
                    variant="ghost"
                  >
                    <Glyph name="ellipsis" />
                  </IconButton>
                )}
              />
              <MenuContent>
                <MenuItem>Copy</MenuItem>
                <MenuItem disabled={shared} tone="danger">
                  Delete
                </MenuItem>
              </MenuContent>
            </Menu>
          </ListItemActions>

          <ListItemSwipe>
            <ListItemSwipeAction>
              <Glyph name="copy" />
              Copy
            </ListItemSwipeAction>
            <ListItemSwipeAction disabled={shared} tone="danger">
              <Glyph name="trash" />
              Delete
            </ListItemSwipeAction>
          </ListItemSwipe>
        </ListItem>
      ))}
    </List>
  );
}
