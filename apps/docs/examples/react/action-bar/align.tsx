import {
  ActionBar,
  ActionBarAction,
  ActionBarActions,
  ActionBarStatus,
} from '@slotted/react/action-bar';
import { Button } from '@slotted/react/button';
import { Stack } from '@slotted/react/stack';

export default function ActionBarAlignExample() {
  return (
    <Stack gap={3}>
      <ActionBar aria-label="Actions at the end" align="end" variant="raised">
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

      <ActionBar aria-label="Actions at the start" align="start" variant="raised">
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

      <ActionBar aria-label="Actions at the center" align="center" variant="raised">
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
    </Stack>
  );
}
