import {
  ActionBar,
  ActionBarAction,
  ActionBarActions,
  ActionBarStatus,
} from '@slotted/react/action-bar';
import { Button } from '@slotted/react/button';
import { Stack } from '@slotted/react/stack';

export default function ActionBarSizesExample() {
  return (
    <Stack gap={3}>
      <ActionBar aria-label="Small bar" size="sm" variant="raised">
        <ActionBarStatus>Draft saved at 14:07</ActionBarStatus>
        <ActionBarActions>
          <ActionBarAction>
            <Button tone="secondary" variant="ghost">
              Discard changes
            </Button>
          </ActionBarAction>
          <ActionBarAction>
            <Button>Save order</Button>
          </ActionBarAction>
        </ActionBarActions>
      </ActionBar>

      <ActionBar aria-label="Medium bar" size="md" variant="raised">
        <ActionBarStatus>Draft saved at 14:07</ActionBarStatus>
        <ActionBarActions>
          <ActionBarAction>
            <Button tone="secondary" variant="ghost">
              Discard changes
            </Button>
          </ActionBarAction>
          <ActionBarAction>
            <Button>Save order</Button>
          </ActionBarAction>
        </ActionBarActions>
      </ActionBar>

      <ActionBar aria-label="Large bar" size="lg" variant="raised">
        <ActionBarStatus>Draft saved at 14:07</ActionBarStatus>
        <ActionBarActions>
          <ActionBarAction>
            <Button size="sm" tone="secondary" variant="ghost">
              Discard changes
            </Button>
          </ActionBarAction>
          <ActionBarAction>
            <Button>Save order</Button>
          </ActionBarAction>
        </ActionBarActions>
      </ActionBar>
    </Stack>
  );
}
