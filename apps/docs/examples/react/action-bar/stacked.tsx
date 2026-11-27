import {
  ActionBar,
  ActionBarAction,
  ActionBarActions,
  ActionBarOverflow,
} from '@slotted/react/action-bar';
import { Button } from '@slotted/react/button';
import { MenuItem } from '@slotted/react/menu';
import { Stack } from '@slotted/react/stack';

export default function ActionBarStackedExample() {
  return (
    <Stack gap={4}>
      <ActionBar aria-label="Order SO-20418 actions without a menu" variant="raised">
        <ActionBarActions>
          <ActionBarAction>
            <Button tone="secondary" variant="ghost">
              Discard all changes
            </Button>
          </ActionBarAction>
          <ActionBarAction>
            <Button variant="outline">Save as draft</Button>
          </ActionBarAction>
          <ActionBarAction>
            <Button>Submit for approval</Button>
          </ActionBarAction>
        </ActionBarActions>
      </ActionBar>

      <ActionBar aria-label="Order SO-20418 actions with a menu" variant="raised">
        <ActionBarActions>
          <ActionBarAction counterpart={<MenuItem>Discard all changes</MenuItem>}>
            <Button tone="secondary" variant="ghost">
              Discard all changes
            </Button>
          </ActionBarAction>
          <ActionBarAction counterpart={<MenuItem>Save as draft</MenuItem>}>
            <Button variant="outline">Save as draft</Button>
          </ActionBarAction>
          <ActionBarAction>
            <Button>Submit for approval</Button>
          </ActionBarAction>
          <ActionBarOverflow />
        </ActionBarActions>
      </ActionBar>
    </Stack>
  );
}
