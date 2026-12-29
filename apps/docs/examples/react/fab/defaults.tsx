import { Fab, FabButton, FabDefaultsProvider, FabIcon, FabLabel } from '@slotted/react/fab';
import { Grid } from '@slotted/react/grid';
import { Glyph, Icon } from '@slotted/react/icon';

const PANE = {
  backgroundColor: 'var(--slotted-surface-sunken)',
  blockSize: '7rem',
  borderRadius: 'var(--slotted-radius-lg)',
  overflow: 'auto',
};

export default function FabDefaultsExample() {
  return (
    <FabDefaultsProvider position="sticky" shape="rounded" tone="surface">
      <Grid minItemWidth="md">
        <div style={PANE}>
          <Fab>
            <FabButton>
              <FabIcon>
                <Icon>
                  <Glyph name="plus" />
                </Icon>
              </FabIcon>
              <FabLabel>New order</FabLabel>
            </FabButton>
          </Fab>
        </div>
        <div style={PANE}>
          <Fab tone="accent">
            <FabButton>
              <FabIcon>
                <Icon>
                  <Glyph name="pencil" />
                </Icon>
              </FabIcon>
              <FabLabel>Compose</FabLabel>
            </FabButton>
          </Fab>
        </div>
      </Grid>
    </FabDefaultsProvider>
  );
}
