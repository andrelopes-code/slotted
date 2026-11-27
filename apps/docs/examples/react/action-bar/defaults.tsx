import {
  ActionBar,
  ActionBarAction,
  ActionBarActions,
  ActionBarDefaultsProvider,
  ActionBarStatus,
} from '@slotted/react/action-bar';
import { Button } from '@slotted/react/button';
import { Stack } from '@slotted/react/stack';

export default function ActionBarDefaultsExample() {
  return (
    <ActionBarDefaultsProvider align="start" size="sm" variant="raised">
      <Stack gap={3}>
        <ActionBar aria-label="Bar with the defaults">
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

        <ActionBar aria-label="Bar with its own align and size" align="end" size="lg">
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
    </ActionBarDefaultsProvider>
  );
}
