import { useState } from 'react';

import { Avatar } from '@slotted/react/avatar';
import { Button, IconButton } from '@slotted/react/button';
import { Container } from '@slotted/react/container';
import { Glyph, Icon } from '@slotted/react/icon';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemActions,
  ListItemBody,
  ListItemButton,
  ListItemDescription,
  ListItemEnd,
  ListItemLabel,
  ListItemStart,
  ListItemSwipe,
  ListItemSwipeAction,
} from '@slotted/react/list-item';
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from '@slotted/react/menu';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { createToaster, ToastRegion } from '@slotted/react/toast';

const MESSAGES = [
  { id: 'm1', from: 'Maria Chen', subject: 'Dock 4 is clear for the Reno pallets', time: '09:42' },
  { id: 'm2', from: 'Contoso Foods', subject: 'Invoice SO-10483 is approved', time: '09:18' },
  { id: 'm3', from: 'Tomás Rivera', subject: 'Two cartons short on SO-10484', time: '08:55' },
  { id: 'm4', from: 'Fabrikam Supply', subject: 'New price list for January', time: '08:31' },
  { id: 'm5', from: 'Aisha Khan', subject: 'Photos of the damaged crate', time: '08:02' },
  { id: 'm6', from: 'Adventure Works', subject: 'Can we move Friday to 14:00', time: 'Sun' },
  { id: 'm7', from: 'Jonas Weber', subject: 'Shift plan for the first week', time: 'Sun' },
  { id: 'm8', from: 'Litware', subject: 'Return label for SO-10466', time: 'Sat' },
  { id: 'm9', from: 'Priya Nair', subject: 'Count of aisle 12 is done', time: 'Sat' },
  { id: 'm10', from: 'Tailspin Toys', subject: 'Thank you for the fast delivery', time: 'Fri' },
  { id: 'm11', from: 'Marcus Lee', subject: 'Forklift 3 is back from service', time: 'Fri' },
  { id: 'm12', from: 'Wide World', subject: 'Customs papers for SO-10459', time: 'Thu' },
];

/* A queue for this example. The shared `toast` serves the whole application. */
const toaster = createToaster();

export default function ListItemSwipeExample() {
  const [read, setRead] = useState(['m2', 'm4', 'm6', 'm7', 'm8', 'm9', 'm10', 'm11', 'm12']);
  const [gone, setGone] = useState<string[]>([]);

  function handleRead(id: string) {
    setRead((ids) => (ids.includes(id) ? ids.filter((each) => each !== id) : [...ids, id]));
  }

  function handleRemove(id: string, title: string) {
    setGone((ids) => [...ids, id]);
    const toast = toaster.show({
      hideIcon: true,
      title,
      actions: (
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setGone((ids) => ids.filter((each) => each !== id));
            toaster.dismiss(toast);
          }}
        >
          Undo
        </Button>
      ),
    });
  }

  return (
    <div>
      <PageHeader size="lg">
        <PageHeaderTitleArea>
          <PageHeaderTitleRow>
            <PageHeaderTitle>
              <PageHeaderHeading>Inbox</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <List aria-label="Messages" fill="inset" inset size="lg" variant="ruled">
          {MESSAGES.filter(({ id }) => !gone.includes(id)).map(({ id, from, subject, time }) => {
            const unread = !read.includes(id);
            const toggle = unread ? 'Mark as read' : 'Mark as unread';

            return (
              <ListItem key={id} truncate>
                <ListItemButton>
                  <ListItemStart>
                    <Avatar name={from} size="sm" />
                  </ListItemStart>
                  <ListItemBody>
                    <ListItemLabel>{unread ? <strong>{from}</strong> : from}</ListItemLabel>
                    <ListItemDescription>{subject}</ListItemDescription>
                  </ListItemBody>
                  <ListItemEnd>{time}</ListItemEnd>
                </ListItemButton>

                <ListItemActions>
                  <Menu align="end">
                    <MenuTrigger
                      render={(props) => (
                        <IconButton
                          {...props}
                          aria-label={`Actions for ${from}`}
                          size="sm"
                          variant="ghost"
                        >
                          <Glyph name="ellipsis" />
                        </IconButton>
                      )}
                    />
                    <MenuContent>
                      <MenuItem onSelect={() => handleRead(id)}>{toggle}</MenuItem>
                      <MenuItem onSelect={() => handleRemove(id, 'Message archived')}>
                        Archive
                      </MenuItem>
                      <MenuSeparator />
                      <MenuItem tone="danger" onSelect={() => handleRemove(id, 'Message deleted')}>
                        Delete
                      </MenuItem>
                    </MenuContent>
                  </Menu>
                </ListItemActions>

                <ListItemSwipe side="start">
                  <ListItemSwipeAction tone="accent" onClick={() => handleRead(id)}>
                    <Glyph name={unread ? 'eye' : 'eye-off'} />
                    {unread ? 'Read' : 'Unread'}
                  </ListItemSwipeAction>
                </ListItemSwipe>

                <ListItemSwipe side="end">
                  <ListItemSwipeAction removes onClick={() => handleRemove(id, 'Message archived')}>
                    <Icon>
                      <svg
                        fill="none"
                        stroke="currentColor"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path d="M3 3h18v5H3z" />
                        <path d="M5 8v11a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8" />
                        <path d="M10 12h4" />
                      </svg>
                    </Icon>
                    Archive
                  </ListItemSwipeAction>
                  <ListItemSwipeAction
                    removes
                    tone="danger"
                    onClick={() => handleRemove(id, 'Message deleted')}
                  >
                    <Glyph name="trash" />
                    Delete
                  </ListItemSwipeAction>
                </ListItemSwipe>
              </ListItem>
            );
          })}
        </List>
      </Container>

      <ToastRegion toaster={toaster} />
    </div>
  );
}
