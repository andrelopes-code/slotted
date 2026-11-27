import {
  ActionBar,
  ActionBarAction,
  ActionBarActions,
  ActionBarOverflow,
} from '@slotted/react/action-bar';
import { Button } from '@slotted/react/button';
import { MenuItem } from '@slotted/react/menu';

export default function ActionBarPriorityExample() {
  return (
    <ActionBar aria-label="Purchase order PO-4521 actions" variant="raised">
      <ActionBarActions>
        <ActionBarAction priority="hide">
          <Button variant="ghost">Preview PDF</Button>
        </ActionBarAction>
        <ActionBarAction counterpart={<MenuItem>Duplicate order</MenuItem>}>
          <Button variant="ghost">Duplicate order</Button>
        </ActionBarAction>
        <ActionBarAction priority="high" counterpart={<MenuItem>Send back to buyer</MenuItem>}>
          <Button variant="outline">Send back to buyer</Button>
        </ActionBarAction>
        <ActionBarAction>
          <Button>Approve</Button>
        </ActionBarAction>
        <ActionBarOverflow />
      </ActionBarActions>
    </ActionBar>
  );
}
