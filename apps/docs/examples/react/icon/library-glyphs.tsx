import { Grid } from '@slotted/react/grid';
import { Glyph, Icon } from '@slotted/react/icon';
import type { GlyphName } from '@slotted/react/icon';
import { Inline } from '@slotted/react/inline';
import { Text } from '@slotted/react/typography';

const GLYPHS: readonly GlyphName[] = [
  'search',
  'calendar',
  'bell',
  'download',
  'upload',
  'copy',
  'pencil',
  'trash',
  'lock',
  'inbox',
  'paperclip',
  'chevron-right',
];

export default function IconLibraryGlyphsExample() {
  return (
    <Grid columns={3} gap={4}>
      {GLYPHS.map((name) => (
        <Inline key={name} align="center" gap={2}>
          <Icon>
            <Glyph name={name} />
          </Icon>
          <Text size="xs">{name}</Text>
        </Inline>
      ))}
    </Grid>
  );
}
