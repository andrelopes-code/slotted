import {
  ActionBar,
  ActionBarAction,
  ActionBarActions,
  ActionBarStatus,
} from '@slotted/react/action-bar';
import { Button } from '@slotted/react/button';

export default function ActionBarBasicExample() {
  return (
    <ActionBar aria-label="Purchase order PO-4521 actions" variant="raised">
      <ActionBarStatus>Draft saved at 14:07</ActionBarStatus>
      <ActionBarActions>
        <ActionBarAction>
          <Button tone="secondary" variant="ghost">
            Discard changes
          </Button>
        </ActionBarAction>
        <ActionBarAction>
          <Button>Submit for approval</Button>
        </ActionBarAction>
      </ActionBarActions>
    </ActionBar>
  );
}
