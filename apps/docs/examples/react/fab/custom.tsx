import type { CSSProperties } from 'react';

import { Container } from '@slotted/react/container';
import { Fab, FabAction, FabActions, FabButton, FabIcon, FabLabel } from '@slotted/react/fab';
import { Glyph, Icon } from '@slotted/react/icon';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Text } from '@slotted/react/typography';

const BRAND = {
  '--slotted-fab-action-background': 'var(--slotted-surface-inverse)',
  '--slotted-fab-action-color': 'var(--slotted-surface)',
  '--slotted-fab-background': 'var(--slotted-surface-inverse)',
  '--slotted-fab-color': 'var(--slotted-surface)',
  '--slotted-fab-glow-color': 'transparent',
  '--slotted-fab-offset': '20px',
  '--slotted-fab-radius': '14px',
  '--slotted-fab-size': '52px',
} as CSSProperties;

export default function FabCustom() {
  return (
    <div>
      <PageHeader material size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Atelier</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <Text style={{ paddingBlock: 'var(--slotted-space-6)' }}>
          The button takes the ink of the brand, a tighter corner and a wider margin.
        </Text>
      </Container>

      <Fab style={BRAND}>
        <FabButton>
          <FabIcon>
            <Icon>
              <Glyph name="pencil" />
            </Icon>
          </FabIcon>
          <FabLabel>Sketch</FabLabel>
        </FabButton>

        <FabActions>
          <FabAction>
            <FabIcon>
              <Icon>
                <Glyph name="file-image" />
              </Icon>
            </FabIcon>
            <FabLabel>From a photo</FabLabel>
          </FabAction>
          <FabAction>
            <FabIcon>
              <Icon>
                <Glyph name="file" />
              </Icon>
            </FabIcon>
            <FabLabel>Blank page</FabLabel>
          </FabAction>
        </FabActions>
      </Fab>
    </div>
  );
}
