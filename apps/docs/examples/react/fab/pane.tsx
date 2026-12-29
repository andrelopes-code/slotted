import { Fab, FabButton, FabIcon, FabLabel } from '@slotted/react/fab';
import { Grid } from '@slotted/react/grid';
import { Glyph, Icon } from '@slotted/react/icon';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemBody,
  ListItemContent,
  ListItemDescription,
  ListItemEnd,
  ListItemLabel,
} from '@slotted/react/list-item';
import { Stack } from '@slotted/react/stack';
import { Heading, Text } from '@slotted/react/typography';

const NOTES = Array.from({ length: 14 }, (_, index) => ({
  id: index + 1,
  title: ['Dock schedule', 'Cup suppliers', 'Spring line', 'Returns'][index % 4]!,
  note: ['Trucks at 9:00', 'Three quotes', 'Eight photos left', 'Two open cases'][index % 4],
  when: `March ${20 - index}`,
}));

const PANE = {
  blockSize: '26rem',
  borderColor: 'var(--slotted-border-subtle)',
  borderRadius: 'var(--slotted-radius-lg)',
  borderStyle: 'solid',
  borderWidth: 1,
  boxSizing: 'border-box' as const,
  overflow: 'auto',
  paddingInline: 'var(--slotted-space-5)',
};

export default function FabPane() {
  return (
    <Grid minItemWidth="md">
      <div style={PANE}>
        <div style={{ paddingBlockEnd: 'var(--slotted-fab-clearance)' }}>
          <List aria-label="Notes" fill="inset" inset variant="ruled">
            {NOTES.map((entry) => (
              <ListItem key={entry.id}>
                <ListItemContent>
                  <ListItemBody>
                    <ListItemLabel>{entry.title}</ListItemLabel>
                    <ListItemDescription>{entry.note}</ListItemDescription>
                  </ListItemBody>
                  <ListItemEnd>{entry.when}</ListItemEnd>
                </ListItemContent>
              </ListItem>
            ))}
          </List>
        </div>

        <Fab position="sticky">
          <FabButton>
            <FabIcon>
              <Icon>
                <Glyph name="pencil" />
              </Icon>
            </FabIcon>
            <FabLabel>Write</FabLabel>
          </FabButton>
        </Fab>
      </div>

      <Stack gap={3} style={{ ...PANE, paddingBlock: 'var(--slotted-space-6)' }}>
        <Heading level={2} size="md">
          Dock schedule
        </Heading>
        <Text>Trucks load at 9:00 and at 14:00. The second one takes the pallets for Denver.</Text>
      </Stack>
    </Grid>
  );
}
