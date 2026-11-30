import type { CSSProperties } from 'react';

import { Card } from '@slotted/react/card';
import { Page, PageBody } from '@slotted/react/page';
import { Stack } from '@slotted/react/stack';
import { Text } from '@slotted/react/typography';

const WIDTHS = [
  { width: 'measure', extent: '65 characters' },
  { width: 'content', extent: '56rem, 896 pixels' },
  { width: 'wide', extent: '80rem, 1280 pixels' },
  { width: 'full', extent: '120rem, 1920 pixels' },
  { width: 'bleed', extent: 'the whole screen' },
] as const;

/** A 2560-pixel screen drawn at 24 percent of its size, so each width has room to differ. */
const SCREEN: CSSProperties = { inlineSize: 2560, zoom: 0.24 };
/** Narrower than the drawing, on a phone, the example scrolls sideways. */
const FRAME: CSSProperties = { overflowX: 'auto' };
/** The column the body holds, drawn as an empty card. */
const COLUMN: CSSProperties = { blockSize: 120 };

export default function PageWidthExample() {
  return (
    <Stack gap={5} style={FRAME}>
      {WIDTHS.map(({ width, extent }) => (
        <Stack gap={2} key={width}>
          <Text size="sm">
            <strong>{width}</strong> · {extent}
          </Text>
          <div style={SCREEN}>
            <Page ground="sunken" landmark="none" width={width}>
              <PageBody>
                <Card style={COLUMN} />
              </PageBody>
            </Page>
          </div>
        </Stack>
      ))}
    </Stack>
  );
}
