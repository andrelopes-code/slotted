import { useState } from 'react';

import { Button } from '@slotted/react/button';
import { Field, FieldLabel } from '@slotted/react/field';
import { Glyph, Icon } from '@slotted/react/icon';
import type { GlyphName } from '@slotted/react/icon';
import { Page, PageBody } from '@slotted/react/page';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { Stack } from '@slotted/react/stack';
import { TabBar, TabBarIcon, TabBarItem, TabBarLabel } from '@slotted/react/tab-bar';
import { TextField } from '@slotted/react/text-field';
import { Textarea } from '@slotted/react/textarea';
import { Text } from '@slotted/react/typography';

const DESTINATIONS: { value: string; label: string; glyph: GlyphName }[] = [
  { value: 'route', label: 'Route', glyph: 'trending-up' },
  { value: 'stops', label: 'Stops', glyph: 'inbox' },
  { value: 'report', label: 'Report', glyph: 'pencil' },
  { value: 'alerts', label: 'Alerts', glyph: 'bell' },
];

/* A page shorter than the screen is a column of its height: the bar ends it at the bottom edge. */
const COLUMN = { display: 'flex', flexDirection: 'column', minBlockSize: '100dvh' } as const;

export default function TabBarKeyboard() {
  const [section, setSection] = useState('report');

  return (
    <div style={COLUMN}>
      <Page ground="surface" landmark="none">
        <PageHeader>
          <PageHeaderTitleArea>
            <PageHeaderTitleRow>
              <PageHeaderTitle>
                <PageHeaderHeading>Report a problem</PageHeaderHeading>
              </PageHeaderTitle>
            </PageHeaderTitleRow>
          </PageHeaderTitleArea>
        </PageHeader>

        <PageBody>
          <Stack gap={6}>
            <Text tone="muted">Stop 6 of 14, Harbor Freight in Tacoma, WA.</Text>

            <Field>
              <FieldLabel>Shipment</FieldLabel>
              <TextField defaultValue="SH-88213" />
            </Field>
            <Field>
              <FieldLabel>Contact at the dock</FieldLabel>
              <TextField placeholder="Name or phone" />
            </Field>
            <Field>
              <FieldLabel>What happened</FieldLabel>
              <Textarea placeholder="Two pallets arrived with torn film" rows={6} />
            </Field>
            <Button>Send report</Button>
          </Stack>
        </PageBody>
      </Page>

      <TabBar aria-label="Driver" value={section} onValueChange={(next) => setSection(next ?? '')}>
        {DESTINATIONS.map(({ value, label, glyph }) => (
          <TabBarItem href={`#${value}`} key={value} value={value}>
            <TabBarIcon>
              <Icon>
                <Glyph name={glyph} />
              </Icon>
            </TabBarIcon>
            <TabBarLabel>{label}</TabBarLabel>
          </TabBarItem>
        ))}
      </TabBar>
    </div>
  );
}
