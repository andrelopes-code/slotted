import { useState } from 'react';

import { Button, IconButton } from '@slotted/react/button';
import { Container } from '@slotted/react/container';
import { Glyph } from '@slotted/react/icon';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemActions,
  ListItemBody,
  ListItemContent,
  ListItemDescription,
  ListItemEnd,
  ListItemLabel,
  ListItemSwipe,
  ListItemSwipeAction,
} from '@slotted/react/list-item';
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@slotted/react/menu';
import {
  PageHeader,
  PageHeaderHeading,
  PageHeaderTitle,
  PageHeaderTitleArea,
  PageHeaderTitleRow,
} from '@slotted/react/page-header';
import { createToaster, ToastRegion } from '@slotted/react/toast';

const REQUESTS = [
  { id: 'PR-2041', item: 'Pallet wrap, 40 rolls', by: 'Maria Chen', total: '$612.00' },
  { id: 'PR-2042', item: 'Forklift battery', by: 'Marcus Lee', total: '$1,980.00' },
  { id: 'PR-2043', item: 'Label printer ribbon', by: 'Priya Nair', total: '$84.50' },
  { id: 'PR-2044', item: 'Safety gloves, 200 pairs', by: 'Aisha Khan', total: '$430.00' },
  { id: 'PR-2045', item: 'Dock light, 2 units', by: 'Jonas Weber', total: '$256.00' },
  { id: 'PR-2046', item: 'Cold chain sensors', by: 'Tomás Rivera', total: '$1,145.00' },
];

/* A queue for this example. The shared `toast` serves the whole application. */
const toaster = createToaster();

export default function ListItemSwipeFull() {
  const [answered, setAnswered] = useState<string[]>([]);

  const open = REQUESTS.filter(({ id }) => !answered.includes(id));

  function handleAnswer(id: string, answer: 'approved' | 'declined') {
    setAnswered((ids) => [...ids, id]);
    const toast = toaster.show({
      hideIcon: true,
      title: `${id} ${answer}`,
      actions: (
        <Button
          size="sm"
          variant="outline"
          onClick={() => {
            setAnswered((ids) => ids.filter((each) => each !== id));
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
              <PageHeaderHeading>Approvals</PageHeaderHeading>
            </PageHeaderTitle>
          </PageHeaderTitleRow>
        </PageHeaderTitleArea>
      </PageHeader>

      <Container>
        <List aria-label="Purchase requests" fill="inset" inset size="lg" variant="ruled">
          {open.map(({ id, item, by, total }) => (
            <ListItem key={id} endPlacement="beside" truncate>
              <ListItemContent>
                <ListItemBody>
                  <ListItemLabel>{item}</ListItemLabel>
                  <ListItemDescription>
                    {id} · {by}
                  </ListItemDescription>
                </ListItemBody>
                <ListItemEnd>{total}</ListItemEnd>
              </ListItemContent>

              <ListItemActions>
                <Menu align="end">
                  <MenuTrigger
                    render={(props) => (
                      <IconButton {...props} aria-label={`Answer ${id}`} size="sm" variant="ghost">
                        <Glyph name="ellipsis" />
                      </IconButton>
                    )}
                  />
                  <MenuContent>
                    <MenuItem onSelect={() => handleAnswer(id, 'approved')}>Approve</MenuItem>
                    <MenuItem tone="danger" onSelect={() => handleAnswer(id, 'declined')}>
                      Decline
                    </MenuItem>
                  </MenuContent>
                </Menu>
              </ListItemActions>

              <ListItemSwipe fullSwipe side="start">
                <ListItemSwipeAction
                  removes
                  tone="success"
                  onClick={() => handleAnswer(id, 'approved')}
                >
                  <Glyph name="check" />
                  Approve
                </ListItemSwipeAction>
              </ListItemSwipe>

              <ListItemSwipe fullSwipe side="end">
                <ListItemSwipeAction
                  removes
                  tone="danger"
                  onClick={() => handleAnswer(id, 'declined')}
                >
                  <Glyph name="x" />
                  Decline
                </ListItemSwipeAction>
              </ListItemSwipe>
            </ListItem>
          ))}
        </List>
      </Container>

      <ToastRegion toaster={toaster} />
    </div>
  );
}
