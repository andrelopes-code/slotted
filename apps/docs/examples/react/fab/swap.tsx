import { useState } from 'react';

import { Container } from '@slotted/react/container';
import { Fab, FabButton, FabIcon, FabLabel } from '@slotted/react/fab';
import { Glyph, Icon } from '@slotted/react/icon';
import type { GlyphName } from '@slotted/react/icon';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemBody,
  ListItemContent,
  ListItemDescription,
  ListItemEnd,
  ListItemLabel,
} from '@slotted/react/list-item';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { TabBar, TabBarIcon, TabBarItem, TabBarLabel } from '@slotted/react/tab-bar';

const SECTIONS: {
  value: string;
  title: string;
  glyph: GlyphName;
  action: { glyph: GlyphName; label: string };
  rows: { title: string; note: string; end: string }[];
}[] = [
  {
    value: 'orders',
    title: 'Orders',
    glyph: 'inbox',
    action: { glyph: 'plus', label: 'New order' },
    rows: [
      { title: 'NW-20418', note: 'Harbor Coffee', end: '$1,284.00' },
      { title: 'NW-20431', note: 'Pine & Salt', end: '$642.50' },
      { title: 'NW-20444', note: 'Vale Studio', end: '$318.00' },
    ],
  },
  {
    value: 'notes',
    title: 'Notes',
    glyph: 'file-text',
    action: { glyph: 'pencil', label: 'Write' },
    rows: [
      { title: 'Dock schedule', note: 'Trucks at 9:00 and 14:00', end: 'Today' },
      { title: 'Cup suppliers', note: 'Three quotes to compare', end: 'Monday' },
    ],
  },
  {
    value: 'files',
    title: 'Files',
    glyph: 'file',
    action: { glyph: 'upload', label: 'Upload a file' },
    rows: [
      { title: 'Price list.pdf', note: 'Shared with sales', end: '1.2 MB' },
      { title: 'Reno floor plan.png', note: 'Only you', end: '840 KB' },
    ],
  },
];

export default function FabSwap() {
  const [value, setValue] = useState('orders');
  const section = SECTIONS.find((entry) => entry.value === value) ?? SECTIONS[0]!;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minBlockSize: '100dvh' }}>
      <PageHeader material size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>{section.title}</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <List aria-label={section.title} fill="inset" inset variant="ruled">
          {section.rows.map((entry) => (
            <ListItem key={entry.title}>
              <ListItemContent>
                <ListItemBody>
                  <ListItemLabel>{entry.title}</ListItemLabel>
                  <ListItemDescription>{entry.note}</ListItemDescription>
                </ListItemBody>
                <ListItemEnd>{entry.end}</ListItemEnd>
              </ListItemContent>
            </ListItem>
          ))}
        </List>
      </Container>

      <Fab>
        <FabButton>
          <FabIcon>
            <Icon>
              <Glyph name={section.action.glyph} />
            </Icon>
          </FabIcon>
          <FabLabel>{section.action.label}</FabLabel>
        </FabButton>
      </Fab>

      <TabBar aria-label="Northwind" value={value} onValueChange={(next) => setValue(next ?? '')}>
        {SECTIONS.map((entry) => (
          <TabBarItem key={entry.value} value={entry.value}>
            <TabBarIcon>
              <Icon>
                <Glyph name={entry.glyph} />
              </Icon>
            </TabBarIcon>
            <TabBarLabel>{entry.title}</TabBarLabel>
          </TabBarItem>
        ))}
      </TabBar>
    </div>
  );
}
