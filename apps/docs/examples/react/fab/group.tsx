import { useState } from 'react';

import { Container } from '@slotted/react/container';
import { Fab, FabButton, FabGroup, FabIcon, FabLabel } from '@slotted/react/fab';
import { Glyph, Icon } from '@slotted/react/icon';
import type { GlyphName } from '@slotted/react/icon';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const HELP: { label: string; glyph: GlyphName }[] = [
  { label: 'Guide', glyph: 'circle-question' },
  { label: 'Tour', glyph: 'play' },
  { label: 'Chat', glyph: 'mic' },
];

export default function FabGroupExample() {
  const [asked, setAsked] = useState('Pick one of the three to begin.');

  return (
    <div>
      <PageHeader material size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Set up your store</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <Stack gap={4} style={{ paddingBlock: 'var(--slotted-space-6)' }}>
          <Text>
            Add your products, connect a carrier and print the first label. It takes about ten
            minutes.
          </Text>
          <Text size="sm" tone="muted">
            {asked}
          </Text>
        </Stack>
      </Container>

      <Fab shape="rounded" tone="surface">
        <FabGroup aria-label="Help">
          {HELP.map(({ label, glyph }) => (
            <FabButton key={label} onClick={() => setAsked(`${label} opened.`)}>
              <FabIcon>
                <Icon>
                  <Glyph name={glyph} />
                </Icon>
              </FabIcon>
              <FabLabel>{label}</FabLabel>
            </FabButton>
          ))}
        </FabGroup>
      </Fab>
    </div>
  );
}
