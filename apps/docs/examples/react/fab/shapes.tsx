import { Fab, FabButton, FabIcon, FabLabel } from '@slotted/react/fab';
import { Grid } from '@slotted/react/grid';
import { Glyph, Icon } from '@slotted/react/icon';

const SHAPES = ['full', 'rounded'] as const;

const PANE = {
  backgroundColor: 'var(--slotted-surface-sunken)',
  blockSize: '7rem',
  borderRadius: 'var(--slotted-radius-lg)',
  overflow: 'auto',
};

export default function FabShapes() {
  return (
    <Grid minItemWidth="md">
      {SHAPES.map((shape) => (
        <div key={shape} style={PANE}>
          <Fab position="sticky" shape={shape}>
            <FabButton>
              <FabIcon>
                <Icon>
                  <Glyph name="plus" />
                </Icon>
              </FabIcon>
              <FabLabel>New order</FabLabel>
            </FabButton>
          </Fab>
          <Fab extended={false} placement="bottom-start" position="sticky" shape={shape}>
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
