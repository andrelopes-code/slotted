import { useEffect, useState } from 'react';

import { Container } from '@slotted/react/container';
import { Fab, FabButton, FabIcon, FabLabel } from '@slotted/react/fab';
import { Glyph, Icon } from '@slotted/react/icon';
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

const MESSAGES = [
  { from: 'Harbor Coffee', subject: 'Can the order leave today?', when: '9:41' },
  { from: 'Pine & Salt', subject: 'Invoice NW-20431', when: '8:12' },
  { from: 'Vale Studio', subject: 'New delivery address', when: 'Monday' },
];

export default function FabShortcut() {
  const [drafts, setDrafts] = useState(0);

  /* The button shows and announces the key; the application listens for it. */
  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const typing = (event.target as Element).matches('input, textarea, [contenteditable]');
      if (event.key === 'c' && !typing && !event.metaKey && !event.ctrlKey) {
        setDrafts((current) => current + 1);
      }
    }

    document.addEventListener('keydown', handleKeyDown);

    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  const messages = [
    ...Array.from({ length: drafts }, (_, index) => ({
      from: `Draft ${drafts - index}`,
      subject: 'No recipient yet',
      when: 'Now',
    })),
    ...MESSAGES,
  ];

  return (
    <div>
      <PageHeader material size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Inbox</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <List aria-label="Inbox" fill="inset" inset variant="ruled">
          {messages.map((entry) => (
            <ListItem key={entry.from}>
              <ListItemContent>
                <ListItemBody>
                  <ListItemLabel>{entry.from}</ListItemLabel>
                  <ListItemDescription>{entry.subject}</ListItemDescription>
                </ListItemBody>
                <ListItemEnd>{entry.when}</ListItemEnd>
              </ListItemContent>
            </ListItem>
          ))}
        </List>
      </Container>

      <Fab extended={false}>
        <FabButton shortcut="c" onClick={() => setDrafts(drafts + 1)}>
          <FabIcon>
            <Icon>
              <Glyph name="pencil" />
            </Icon>
          </FabIcon>
          <FabLabel>Compose</FabLabel>
        </FabButton>
      </Fab>
    </div>
  );
}
