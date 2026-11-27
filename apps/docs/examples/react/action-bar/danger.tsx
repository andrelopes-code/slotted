import {
  ActionBar,
  ActionBarAction,
  ActionBarActions,
  ActionBarSeparator,
} from '@slotted/react/action-bar';
import { Button } from '@slotted/react/button';
import { Stack } from '@slotted/react/stack';

export default function ActionBarDangerExample() {
  return (
    <Stack gap={3}>
      <ActionBar aria-label="Invoice INV-20418 actions" variant="raised">
        <ActionBarActions>
          <ActionBarAction>
            <Button tone="danger" variant="ghost">
              Void invoice
            </Button>
          </ActionBarAction>
          <ActionBarSeparator />
          <ActionBarAction>
            <Button tone="secondary" variant="ghost">
              Discard changes
            </Button>
          </ActionBarAction>
          <ActionBarAction>
            <Button>Save invoice</Button>
          </ActionBarAction>
        </ActionBarActions>
      </ActionBar>

      <ActionBar aria-label="Confirm voiding of invoice INV-20418" variant="raised">
        <ActionBarActions>
          <ActionBarAction>
            <Button tone="secondary" variant="ghost">
              Keep invoice
            </Button>
          </ActionBarAction>
          <ActionBarSeparator />
          <ActionBarAction>
            <Button tone="danger">Void invoice</Button>
          </ActionBarAction>
        </ActionBarActions>
      </ActionBar>
    </Stack>
  );
}
