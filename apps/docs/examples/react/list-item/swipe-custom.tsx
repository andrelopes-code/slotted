import type { CSSProperties } from 'react';
import { useState } from 'react';

import { IconButton } from '@slotted/react/button';
import { Glyph } from '@slotted/react/icon';
import { List } from '@slotted/react/list';
import {
  ListItem,
  ListItemActions,
  ListItemBody,
  ListItemContent,
  ListItemDescription,
  ListItemLabel,
  ListItemSwipe,
  ListItemSwipeAction,
} from '@slotted/react/list-item';
import { Menu, MenuContent, MenuItem, MenuTrigger } from '@slotted/react/menu';

/* Narrow soft actions with no word, larger icons and a quicker release with no spring. */
const LOOK = {
  '--slotted-list-item-swipe-action-icon-size': '1.5rem',
  '--slotted-list-item-swipe-action-inline-size': '4rem',
  '--slotted-list-item-swipe-duration': '320ms',
  '--slotted-list-item-swipe-easing': 'var(--slotted-easing-emphasized)',
} as CSSProperties;

const STAR = {
  '--slotted-list-item-swipe-action-background': 'var(--slotted-tone-warning-surface)',
  '--slotted-list-item-swipe-action-background-active': 'var(--slotted-tone-warning-subtle-hover)',
  '--slotted-list-item-swipe-action-color': 'var(--slotted-tone-warning-text)',
} as CSSProperties;

const MUTE = {
  '--slotted-list-item-swipe-action-background': 'var(--slotted-tone-info-surface)',
  '--slotted-list-item-swipe-action-background-active': 'var(--slotted-tone-info-subtle-hover)',
  '--slotted-list-item-swipe-action-color': 'var(--slotted-tone-info-text)',
} as CSSProperties;

const LANES = [
  { id: 'l1', name: 'Reno to Boise', note: '14 trucks a week' },
  { id: 'l2', name: 'Fresno to Portland', note: '9 trucks a week' },
  { id: 'l3', name: 'Tucson to Denver', note: '6 trucks a week' },
];

export default function ListItemSwipeCustom() {
  const [starred, setStarred] = useState<string[]>([]);
  const [muted, setMuted] = useState<string[]>([]);

  return (
    <List aria-label="Lanes" size="lg" style={LOOK} variant="ruled">
      {LANES.map(({ id, name, note }) => {
        const star = starred.includes(id) ? 'Remove the star' : 'Star';
        const mute = muted.includes(id) ? 'Unmute' : 'Mute';

        return (
          <ListItem key={id} truncate>
            <ListItemContent>
              <ListItemBody>
                <ListItemLabel>{name}</ListItemLabel>
                <ListItemDescription>
                  {starred.includes(id) ? 'Starred · ' : ''}
                  {muted.includes(id) ? 'Muted · ' : ''}
                  {note}
                </ListItemDescription>
              </ListItemBody>
            </ListItemContent>

            <ListItemActions>
              <Menu align="end">
                <MenuTrigger
                  render={(props) => (
                    <IconButton
                      {...props}
                      aria-label={`Actions for ${name}`}
                      size="sm"
                      variant="ghost"
                    >
                      <Glyph name="ellipsis" />
                    </IconButton>
                  )}
                />
                <MenuContent>
                  <MenuItem onSelect={() => setStarred((ids) => toggled(ids, id))}>{star}</MenuItem>
                  <MenuItem onSelect={() => setMuted((ids) => toggled(ids, id))}>{mute}</MenuItem>
                </MenuContent>
              </Menu>
            </ListItemActions>

            <ListItemSwipe>
              <ListItemSwipeAction
                aria-label={mute}
                style={MUTE}
                onClick={() => setMuted((ids) => toggled(ids, id))}
              >
                <Glyph name={muted.includes(id) ? 'bell' : 'eye-off'} />
              </ListItemSwipeAction>
              <ListItemSwipeAction
                aria-label={star}
                style={STAR}
                onClick={() => setStarred((ids) => toggled(ids, id))}
              >
                <Glyph name="star" />
              </ListItemSwipeAction>
            </ListItemSwipe>
          </ListItem>
        );
      })}
    </List>
  );
}

function toggled(ids: string[], id: string): string[] {
  return ids.includes(id) ? ids.filter((each) => each !== id) : [...ids, id];
}
