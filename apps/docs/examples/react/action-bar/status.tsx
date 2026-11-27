import {
  ActionBar,
  ActionBarAction,
  ActionBarActions,
  ActionBarStatus,
} from '@slotted/react/action-bar';
import { Button } from '@slotted/react/button';
import { InlineMessage } from '@slotted/react/inline-message';
import { Stack } from '@slotted/react/stack';
import { StatusIndicator } from '@slotted/react/status-indicator';

export default function ActionBarStatusExample() {
  return (
    <Stack gap={3}>
      <ActionBar aria-label="Order SO-20418 actions, no status" variant="raised">
        <ActionBarActions>
          <ActionBarAction>
            <Button tone="secondary" variant="ghost">
              Discard
            </Button>
          </ActionBarAction>
          <ActionBarAction>
            <Button>Save order</Button>
          </ActionBarAction>
        </ActionBarActions>
      </ActionBar>

      <ActionBar aria-label="Order SO-20418 actions, saved time" variant="raised">
        <ActionBarStatus>Draft saved at 14:07</ActionBarStatus>
        <ActionBarActions>
          <ActionBarAction>
            <Button tone="secondary" variant="ghost">
              Discard
            </Button>
          </ActionBarAction>
          <ActionBarAction>
            <Button>Save order</Button>
          </ActionBarAction>
        </ActionBarActions>
      </ActionBar>

      <ActionBar aria-label="Order SO-20418 actions, missing fields" variant="raised">
        <ActionBarStatus>
          <StatusIndicator status="warning">3 required fields are empty</StatusIndicator>
        </ActionBarStatus>
        <ActionBarActions>
          <ActionBarAction>
            <Button tone="secondary" variant="ghost">
              Discard
            </Button>
          </ActionBarAction>
          <ActionBarAction>
            <Button>Save order</Button>
          </ActionBarAction>
        </ActionBarActions>
      </ActionBar>

      <ActionBar aria-label="Order SO-20418 actions, credit limit" variant="raised">
        <ActionBarStatus>
          <InlineMessage tone="danger">
            The order total of 18,400 USD is above the 15,000 USD credit limit of Harbor Outfitters.
          </InlineMessage>
        </ActionBarStatus>
        <ActionBarActions>
          <ActionBarAction>
            <Button tone="secondary" variant="ghost">
              Discard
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
