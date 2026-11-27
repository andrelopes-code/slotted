import { ActionBar, ActionBarAction, ActionBarActions } from '@slotted/react/action-bar';
import { Button } from '@slotted/react/button';
import { Card, CardBody, CardFooter } from '@slotted/react/card';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

export default function ActionBarVariantExample() {
  return (
    <Stack gap={4}>
      <Card>
        <CardBody>
          <Text>Order SO-20418 ships on Friday.</Text>
        </CardBody>
        <CardFooter>
          <ActionBar aria-label="Order SO-20418 actions in a card" variant="plain">
            <ActionBarActions>
              <ActionBarAction>
                <Button tone="secondary" variant="ghost">
                  Cancel order
                </Button>
              </ActionBarAction>
              <ActionBarAction>
                <Button>Confirm shipment</Button>
              </ActionBarAction>
            </ActionBarActions>
          </ActionBar>
        </CardFooter>
      </Card>

      <ActionBar aria-label="Order SO-20418 actions on their own" variant="raised">
        <ActionBarActions>
          <ActionBarAction>
            <Button tone="secondary" variant="ghost">
              Cancel order
            </Button>
          </ActionBarAction>
          <ActionBarAction>
            <Button>Confirm shipment</Button>
          </ActionBarAction>
        </ActionBarActions>
      </ActionBar>
    </Stack>
  );
}
