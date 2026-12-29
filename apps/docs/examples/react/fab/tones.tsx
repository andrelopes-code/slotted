import { Fab, FabButton, FabIcon, FabLabel } from '@slotted/react/fab';
import { Grid } from '@slotted/react/grid';
import { Glyph, Icon } from '@slotted/react/icon';

const TONES = ['accent', 'secondary', 'surface'] as const;

const PANE = {
  backgroundColor: 'var(--slotted-surface-sunken)',
  blockSize: '7rem',
  borderRadius: 'var(--slotted-radius-lg)',
  overflow: 'auto',
};

export default function FabTones() {
  return (
    <Grid minItemWidth="md">
      {TONES.map((tone) => (
        <div key={tone} style={PANE}>
          <Fab position="sticky" tone={tone}>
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
      ))}
    </Grid>
  );
}
