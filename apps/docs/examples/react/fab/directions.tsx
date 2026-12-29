import { useState } from 'react';

import { Container } from '@slotted/react/container';
import { Fab, FabAction, FabActions, FabButton, FabIcon, FabLabel } from '@slotted/react/fab';
import type { FabDirection } from '@slotted/react/fab';
import { Glyph, Icon } from '@slotted/react/icon';
import type { GlyphName } from '@slotted/react/icon';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Segment, SegmentedControl } from '@slotted/react/segmented-control';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const ATTACHMENTS: { label: string; glyph: GlyphName }[] = [
  { label: 'Photo', glyph: 'file-image' },
  { label: 'Voice', glyph: 'mic' },
  { label: 'File', glyph: 'paperclip' },
];

export default function FabDirections() {
  const [direction, setDirection] = useState<FabDirection>('start');
  const [added, setAdded] = useState('Nothing attached yet.');

  return (
    <div>
      <PageHeader material size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Delivery note</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <Stack gap={4} style={{ paddingBlock: 'var(--slotted-space-6)' }}>
          <SegmentedControl
            aria-label="Where the actions open"
            value={direction}
            onValueChange={(next) => setDirection(next as FabDirection)}
          >
            <Segment value="start">In a row</Segment>
            <Segment value="up">In a column</Segment>
          </SegmentedControl>
          <Text>Two pallets left the Reno dock at 9:40. One carton has a torn corner.</Text>
          <Text size="sm" tone="muted">
            {added}
          </Text>
        </Stack>
      </Container>

      <Fab>
        <FabButton>
          <FabIcon>
            <Icon>
              <Glyph name="plus" />
            </Icon>
          </FabIcon>
          <FabLabel>Attach</FabLabel>
        </FabButton>

        <FabActions direction={direction}>
          {ATTACHMENTS.map(({ label, glyph }) => (
            <FabAction key={label} onClick={() => setAdded(`${label} attached.`)}>
              <FabIcon>
                <Icon>
                  <Glyph name={glyph} />
                </Icon>
              </FabIcon>
              <FabLabel>{label}</FabLabel>
            </FabAction>
          ))}
        </FabActions>
      </Fab>
    </div>
  );
}
