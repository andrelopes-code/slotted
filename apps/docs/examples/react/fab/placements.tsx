import { Fab, FabButton, FabIcon, FabLabel } from '@slotted/react/fab';
import type { FabPlacement } from '@slotted/react/fab';
import { Glyph, Icon } from '@slotted/react/icon';

const PLACEMENTS: FabPlacement[] = [
  'top-start',
  'top-center',
  'top-end',
  'center-start',
  'center-center',
  'center-end',
  'bottom-start',
  'bottom-center',
  'bottom-end',
];

const PANE = {
  backgroundColor: 'var(--slotted-surface-sunken)',
  blockSize: '22rem',
  borderRadius: 'var(--slotted-radius-lg)',
  overflow: 'auto',
};

export default function FabPlacements() {
  return (
    <div style={PANE}>
      {PLACEMENTS.map((placement) => (
        <Fab
          extended={false}
          key={placement}
          placement={placement}
          position="sticky"
          tone="surface"
        >
          <FabButton>
            <FabIcon>
              <Icon>
                <Glyph name="plus" />
              </Icon>
            </FabIcon>
            <FabLabel>{placement}</FabLabel>
          </FabButton>
        </Fab>
      ))}
    </div>
  );
}
