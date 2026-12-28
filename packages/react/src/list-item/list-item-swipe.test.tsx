import { act, fireEvent, render, screen } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { List } from '../list';
import { ListItem, ListItemActions, ListItemButton, ListItemSwipe, ListItemSwipeAction } from '.';
import type { ListItemSwipeProps } from '.';

describe('ListItemSwipe', () => {
  afterEach(() => vi.restoreAllMocks());

  it('keeps a closed strip out of reach, and opens it with its state', () => {
    const { container, rerender } = render(<Row open={false} />);
    const strip = container.querySelector('[data-part="swipe"]')!;

    expect(strip).toHaveAttribute('inert');
    expect(strip).toHaveAttribute('data-side', 'end');
    expect(strip).toHaveAttribute('data-part-swipe');

    rerender(<Row open />);

    expect(strip).not.toHaveAttribute('inert');
    expect(container.querySelector('li')).toHaveAttribute('data-swipe', 'end');
  });

  it('starts open, and closes on an action', () => {
    const onArchive = vi.fn();
    const onOpenChange = vi.fn();
    const { container } = render(
      <Row defaultOpen onArchive={onArchive} onOpenChange={onOpenChange} />,
    );

    fireEvent.click(screen.getByRole('button', { name: 'Archive' }));

    expect(onArchive).toHaveBeenCalledTimes(1);
    expect(onOpenChange).toHaveBeenCalledTimes(1);
    expect(onOpenChange.mock.calls[0]![0]).toBe(false);
    expect(onOpenChange.mock.calls[0]![1]).toMatchObject({ reason: 'select' });
    expect(container.querySelector('[data-part="swipe"]')).toHaveAttribute('inert');
  });

  it('asks a controlled strip to close, and stays while it is held open', () => {
    const onOpenChange = vi.fn();
    const { container } = render(<Row open onOpenChange={onOpenChange} />);

    fireEvent.keyDown(document.body, { key: 'Escape' });

    expect(onOpenChange.mock.calls[0]![1]).toMatchObject({ reason: 'escape', value: false });
    expect(container.querySelector('[data-part="swipe"]')).not.toHaveAttribute('inert');
  });

  it('calls the handler of a removing action when the row has left', async () => {
    render(<Removable />);

    fireEvent.click(screen.getByRole('button', { name: 'Delete' }));

    await vi.waitFor(() => expect(screen.queryByText('Order SO-10482')).toBeNull());
  });

  it('writes a native button that submits nothing, with its tone', () => {
    render(<Row defaultOpen />);
    const action = screen.getByRole('button', { name: 'Archive' });

    expect(action).toHaveAttribute('type', 'button');
    expect(action).toHaveAttribute('data-tone', 'accent');
    expect(action).toHaveAttribute('data-part-swipe-action');
  });

  it('gives the consumer the strip through its ref', () => {
    const ref = { current: null as HTMLDivElement | null };
    render(<Row ref={ref} />);

    expect(ref.current).toHaveAttribute('data-part', 'swipe');
  });

  it('says once that a swipe has no other way to it', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    const alone = (
      <List>
        <ListItem>
          <ListItemButton>Order SO-10482</ListItemButton>
          <ListItemSwipe>
            <ListItemSwipeAction>Archive</ListItemSwipeAction>
          </ListItemSwipe>
        </ListItem>
      </List>
    );
    render(alone);
    render(alone);

    expect(error).toHaveBeenCalledTimes(1);
    expect(error.mock.calls[0]![0]).toMatch(/ListItemActions/);
  });

  it('leaves the row as it was when it goes', () => {
    const { container, rerender } = render(<Row open />);

    act(() => rerender(<Row hidden open />));

    expect(container.querySelector('li')).not.toHaveAttribute('data-swipe');
  });
});

interface RowProps extends ListItemSwipeProps {
  onArchive?: () => void;
}

function Row({ hidden = false, onArchive, ...props }: RowProps) {
  return (
    <List>
      <ListItem>
        <ListItemButton>Order SO-10482</ListItemButton>
        <ListItemActions>
          <button type="button">More</button>
        </ListItemActions>
        {!hidden && (
          <ListItemSwipe {...props}>
            <ListItemSwipeAction onClick={onArchive} tone="accent">
              Archive
            </ListItemSwipeAction>
          </ListItemSwipe>
        )}
      </ListItem>
    </List>
  );
}

function Removable() {
  const [present, setPresent] = useState(true);

  return (
    <List>
      {present && (
        <ListItem>
          <ListItemButton>Order SO-10482</ListItemButton>
          <ListItemActions>
            <button type="button">More</button>
          </ListItemActions>
          <ListItemSwipe defaultOpen>
            <ListItemSwipeAction onClick={() => setPresent(false)} removes tone="danger">
              Delete
            </ListItemSwipeAction>
          </ListItemSwipe>
        </ListItem>
      )}
    </List>
  );
}
