import { Glyph, Icon } from '@slotted/react/icon';
import type { GlyphName, IconTone } from '@slotted/react/icon';
import { Grid } from '@slotted/react/grid';
import { Inline } from '@slotted/react/inline';
import { Text } from '@slotted/react/typography';

const TONES: readonly { glyph: GlyphName; tone: IconTone }[] = [
  { glyph: 'pin', tone: 'inherit' },
  { glyph: 'file', tone: 'default' },
  { glyph: 'clock', tone: 'muted' },
  { glyph: 'star', tone: 'accent' },
  { glyph: 'circle-info', tone: 'info' },
  { glyph: 'circle-check', tone: 'success' },
  { glyph: 'circle-alert', tone: 'warning' },
  { glyph: 'circle-x', tone: 'danger' },
];

export default function IconTonesExample() {
  return (
    <Grid columns={2} gap={4}>
      {TONES.map(({ glyph, tone }) => (
        <Inline key={tone} align="center" gap={2}>
          <Icon tone={tone}>
            <Glyph name={glyph} />
          </Icon>
          <Text size="sm">{tone}</Text>
        </Inline>
      ))}
    </Grid>
  );
}
