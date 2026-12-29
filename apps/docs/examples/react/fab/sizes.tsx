import { Fab, FabButton, FabIcon, FabLabel } from '@slotted/react/fab';
import { Grid } from '@slotted/react/grid';
import { Glyph, Icon } from '@slotted/react/icon';

const SIZES = ['sm', 'md', 'lg'] as const;

const PANE = {
  backgroundColor: 'var(--slotted-surface-sunken)',
  blockSize: '7rem',
  borderRadius: 'var(--slotted-radius-lg)',
  overflow: 'auto',
};

export default function FabSizes() {
  return (
    <Grid minItemWidth="md">
      {SIZES.map((size) => (
        <div key={size} style={PANE}>
          <Fab position="sticky" size={size}>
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
      ))}
    </Grid>
  );
}
