import {
  ActionBar,
  ActionBarAction,
  ActionBarActions,
  ActionBarStatus,
} from '@slotted/react/action-bar';
import { Button } from '@slotted/react/button';
import { ScrollArea } from '@slotted/react/scroll-area';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const LINES = [
  'Waterproof shell jacket, 24 units',
  'Trail running shoes, 40 units',
  'Insulated bottle 750 ml, 120 units',
  'Merino base layer, 60 units',
  'Camp stove, 18 units',
  'Headlamp 400 lumens, 75 units',
  'Dry bag 20 L, 90 units',
  'Trekking poles, 32 units',
];

export default function ActionBarStickyExample() {
  return (
    <ScrollArea maxBlockSize="14rem" messages={{ label: 'Lines of order SO-20418' }}>
      <ScrollArea.Content>
        <Stack gap={3}>
          {LINES.map((line) => (
            <Text key={line} size="sm">
              {line}
            </Text>
          ))}
          <ActionBar aria-label="Order SO-20418 actions" sticky variant="raised">
            <ActionBarStatus>8 lines</ActionBarStatus>
            <ActionBarActions>
              <ActionBarAction>
                <Button>Save changes</Button>
              </ActionBarAction>
            </ActionBarActions>
          </ActionBar>
        </Stack>
      </ScrollArea.Content>
    </ScrollArea>
  );
}
