import { Fab, FabButton, FabIcon, FabLabel } from '@slotted/react/fab';
import { Grid } from '@slotted/react/grid';
import { Glyph, Icon } from '@slotted/react/icon';

const STATES = [
  { label: 'Rest', props: {} },
  { label: 'Loading', props: { loading: true } },
  { label: 'Uploading', props: { progress: 64 } },
  { label: 'Disabled', props: { disabled: true } },
];

const PANE = {
  backgroundColor: 'var(--slotted-surface-sunken)',
  blockSize: '7rem',
  borderRadius: 'var(--slotted-radius-lg)',
  overflow: 'auto',
};

export default function FabStates() {
  return (
    <Grid minItemWidth="md">
      {STATES.map(({ label, props }) => (
        <div key={label} style={PANE}>
          <Fab position="sticky">
            <FabButton {...props}>
              <FabIcon>
                <Icon>
                  <Glyph name="upload" />
                </Icon>
              </FabIcon>
              <FabLabel>{label}</FabLabel>
            </FabButton>
          </Fab>
          <Fab extended={false} placement="bottom-start" position="sticky">
            <FabButton {...props}>
              <FabIcon>
                <Icon>
                  <Glyph name="upload" />
                </Icon>
              </FabIcon>
              <FabLabel>{label}</FabLabel>
            </FabButton>
          </Fab>
        </div>
      ))}
    </Grid>
  );
}
