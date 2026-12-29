import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { StrictMode, useState } from 'react';
import { renderToString } from 'react-dom/server';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { VisuallyHidden } from '../visually-hidden';
import {
  Fab,
  FabAction,
  FabActions,
  FabBackToTop,
  FabBadge,
  FabButton,
  FabDefaultsProvider,
  FabGroup,
  FabIcon,
  FabLabel,
} from './index';
import type { FabActionsProps, FabButtonProps, FabProps } from './index';

afterEach(() => vi.useRealTimers());

describe('FabButton', () => {
  it('is one button named by its label, folded or not', () => {
    const onClick = vi.fn();
    render(<Single extended={false} button={{ onClick }} />);
    const button = screen.getByRole('button', { name: 'New order' });

    fireEvent.click(button);

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(button).toHaveAttribute('type', 'button');
    expect(button).not.toHaveAttribute('aria-haspopup');
    expect(root()).toHaveAttribute('data-extended', 'false');
  });

  it('reads the label, then the count and what it counts', () => {
    render(
      <Fab>
        <FabButton>
          <FabIcon />
          <FabLabel>Review order</FabLabel>
          <FabBadge count={120}>
            <VisuallyHidden>items</VisuallyHidden>
          </FabBadge>
        </FabButton>
      </Fab>,
    );

    expect(screen.getByRole('button')).toHaveAccessibleName(/^Review order 99\+\s*items$/);
  });

  it('is a link where it has an address, and the application’s own link through render', () => {
    render(
      <>
        <Single button={{ href: '#new' }} />
        <Single button={{ render: (props) => <a {...props} data-router="" href="#routed" /> }} />
      </>,
    );
    const [link, routed] = screen.getAllByRole('link', { name: 'New order' });

    expect(link).toHaveAttribute('href', '#new');
    expect(link).toHaveAttribute('data-part', 'button');
    expect(routed).toHaveAttribute('data-router');
  });

  it('refuses the press while disabled and while loading, and stays reachable', () => {
    const onClick = vi.fn();
    const { rerender } = render(<Single button={{ disabled: true, onClick }} />);
    const button = screen.getByRole('button');
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-disabled', 'true');
    expect(button).toHaveAttribute('data-disabled');
    expect(button).not.toBeDisabled();

    rerender(<Single button={{ loading: true, onClick }} />);
    fireEvent.click(button);
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(shownFace()).toBe('wait');
    expect(onClick).not.toHaveBeenCalled();
  });

  it('draws a progress, says it is done once, and is itself again', () => {
    vi.useFakeTimers();
    const onComplete = vi.fn();
    const { container, rerender } = render(<Single button={{ onComplete, progress: 40 }} />);
    const button = screen.getByRole('button');
    expect(container.querySelector('[data-part="ring"]')).not.toBeNull();
    expect(button.style.getPropertyValue('--slotted-fab-progress')).toBe('40');
    expect(shownFace()).toBe('mark');

    rerender(<Single button={{ onComplete, progress: 100 }} />);
    expect(onComplete).toHaveBeenCalledTimes(1);
    expect(button).toHaveAttribute('data-complete');
    expect(shownFace()).toBe('check');

    act(() => void vi.advanceTimersByTime(1800));
    expect(button).not.toHaveAttribute('data-complete');
    expect(button).not.toHaveAttribute('aria-disabled');
    expect(container.querySelector('[data-part="ring"]')).toBeNull();
    expect(shownFace()).toBe('mark');
  });

  it('closes the outline it was drawing, and refuses a press until it is over', () => {
    vi.useFakeTimers();
    const onClick = vi.fn();
    const { container, rerender } = render(<Single button={{ onClick, progress: 96 }} />);
    const ring = container.querySelector('[data-part="ring"]');
    const button = screen.getByRole('button');

    rerender(<Single button={{ onClick, progress: 100 }} />);
    expect(container.querySelector('[data-part="ring"]')).toBe(ring);
    expect(button.style.getPropertyValue('--slotted-fab-progress')).toBe('100');

    rerender(<Single button={{ onClick, progress: null }} />);
    expect(container.querySelector('[data-part="ring"]')).toBe(ring);
    fireEvent.click(button);
    expect(onClick).not.toHaveBeenCalled();

    act(() => void vi.advanceTimersByTime(1800));
    expect(container.querySelector('[data-part="ring"]')).toBeNull();
  });

  it('draws the next work from the start, however soon it begins', () => {
    vi.useFakeTimers();
    const { rerender } = render(<Single button={{ progress: 100 }} />);
    expect(shownFace()).toBe('check');

    rerender(<Single button={{ progress: 0 }} />);
    expect(shownFace()).toBe('mark');
    expect(screen.getByRole('button').style.getPropertyValue('--slotted-fab-progress')).toBe('0');
  });

  it('keeps the loader for its way out', () => {
    const { container, rerender } = render(<Single button={{ loading: true }} />);
    expect(shownFace()).toBe('wait');

    rerender(<Single button={{ loading: false }} />);
    expect(container.querySelector('[data-face="wait"]')).not.toBeNull();
    expect(shownFace()).toBe('mark');
  });

  it('states its shortcut the way assistive technology reads it', () => {
    render(<Single button={{ shortcut: 'c' }} />);

    expect(screen.getByRole('button')).toHaveAttribute('aria-keyshortcuts', 'C');
  });

  it('reports a button nobody can name', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    render(
      <Fab>
        <FabButton>
          <FabIcon />
        </FabButton>
      </Fab>,
    );

    expect(error).toHaveBeenCalledWith(expect.stringContaining('needs a FabLabel'));
    error.mockRestore();
  });
});

describe('FabActions', () => {
  it('is the menu of the button, closed at first and out of the way', () => {
    render(<Menu />);
    const button = screen.getByRole('button', { name: 'Create' });
    const menu = screen.getByRole('menu', { hidden: true });

    expect(button).toHaveAttribute('aria-haspopup', 'menu');
    expect(button).toHaveAttribute('aria-expanded', 'false');
    expect(button).toHaveAttribute('aria-controls', menu.id);
    expect(within(menu).getAllByRole('menuitem', { hidden: true })).toHaveLength(3);
    expect(menu).toHaveAttribute('data-direction', 'up');
  });

  it('opens on a press, takes the focus to its first action and is named by the button', () => {
    const onOpenChange = vi.fn();
    render(<Menu onOpenChange={onOpenChange} />);
    press(screen.getByRole('button'));

    expect(root()).toHaveAttribute('data-open');
    expect(screen.getByRole('menu', { name: 'Create' })).toBeInTheDocument();
    expect(screen.getByRole('menuitem', { name: 'Order' })).toHaveFocus();
    expect(shownFace()).toBe('cross');
    expect(onOpenChange).toHaveBeenCalledWith(true, expect.objectContaining({ reason: 'pointer' }));
  });

  it('opens at its last action on the up arrow', () => {
    render(<Menu />);
    fireEvent.keyDown(screen.getByRole('button'), { key: 'ArrowUp' });

    expect(screen.getByRole('menuitem', { name: 'File' })).toHaveFocus();
  });

  it('runs an action, closes and gives the focus back', () => {
    const onClick = vi.fn();
    const onOpenChange = vi.fn();
    render(<Menu onAction={onClick} onOpenChange={onOpenChange} />);
    const button = screen.getByRole('button');
    press(button);

    press(screen.getByRole('menuitem', { name: 'Invoice' }));

    expect(onClick).toHaveBeenCalledTimes(1);
    expect(root()).not.toHaveAttribute('data-open');
    expect(button).toHaveFocus();
    expect(onOpenChange).toHaveBeenLastCalledWith(
      false,
      expect.objectContaining({ reason: 'select' }),
    );
  });

  it('stays open where the application says so, and refuses a disabled action', () => {
    const onClick = vi.fn();
    render(<Menu actions={{ closeOnSelect: false }} disabled onAction={onClick} />);
    press(screen.getByRole('button'));

    press(screen.getByRole('menuitem', { name: 'Invoice' }));

    expect(onClick).not.toHaveBeenCalled();
    expect(root()).toHaveAttribute('data-open');
  });

  it('closes on Escape and gives the focus back', () => {
    render(<Menu />);
    const button = screen.getByRole('button');
    press(button);
    fireEvent.keyDown(document.activeElement!, { key: 'Escape' });

    expect(root()).not.toHaveAttribute('data-open');
    expect(button).toHaveFocus();
  });

  it('leaves the open state to the application that owns it', () => {
    const onOpenChange = vi.fn();
    render(<Menu open={false} onOpenChange={onOpenChange} />);
    press(screen.getByRole('button'));

    expect(onOpenChange).toHaveBeenCalledTimes(1);
    expect(root()).not.toHaveAttribute('data-open');
  });

  it('opens down from the top edge, and says when it is a row', () => {
    const { rerender } = render(<Menu placement="top-end" />);
    const menu = screen.getByRole('menu', { hidden: true });
    expect(menu).toHaveAttribute('data-direction', 'down');
    expect(menu).toHaveAttribute('aria-orientation', 'vertical');

    rerender(<Menu actions={{ direction: 'start' }} />);
    expect(menu).toHaveAttribute('aria-orientation', 'horizontal');
  });

  it('dims the page only where it is asked to', () => {
    const { container, rerender } = render(<Menu />);
    expect(container.querySelector('[data-part="scrim"]')).toBeNull();

    rerender(<Menu actions={{ scrim: true }} />);
    expect(container.querySelector('[data-part="scrim"]')).not.toBeNull();
  });
});

describe('Fab', () => {
  it('moves one place on an arrow key, and tells the application', () => {
    const onPlacementChange = vi.fn();
    render(<Single movable onPlacementChange={onPlacementChange} />);
    fireEvent.keyDown(screen.getByRole('button'), { key: 'ArrowUp' });

    expect(root()).toHaveAttribute('data-placement', 'center-end');
    expect(onPlacementChange).toHaveBeenCalledWith(
      'center-end',
      expect.objectContaining({ reason: 'keyboard' }),
    );
  });

  it('keeps the place the application owns', () => {
    render(<Single movable placement="bottom-start" />);
    fireEvent.keyDown(screen.getByRole('button'), { key: 'ArrowRight' });

    expect(root()).toHaveAttribute('data-placement', 'bottom-start');
  });

  it('says it is hidden, and draws the group and the way to the top with their names', () => {
    render(
      <Fab messages={{ backToTop: 'To the top' }} visible={false}>
        <FabGroup aria-label="Help">
          <FabButton>
            <FabLabel>Guide</FabLabel>
          </FabButton>
        </FabGroup>
        <FabBackToTop />
      </Fab>,
    );

    expect(root()).toHaveAttribute('data-hidden');
    expect(screen.getByRole('group', { name: 'Help' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'To the top' })).toBeInTheDocument();
  });

  it('takes the defaults around it, and its own prop first', () => {
    render(
      <FabDefaultsProvider position="sticky" shape="rounded" tone="surface">
        <Single tone="secondary" />
      </FabDefaultsProvider>,
    );

    expect(root()).toHaveAttribute('data-position', 'sticky');
    expect(root()).toHaveAttribute('data-shape', 'rounded');
    expect(root()).toHaveAttribute('data-tone', 'secondary');
  });

  it('keeps the button mounted as what is written in it changes', () => {
    render(<Swapping />);
    const button = screen.getByRole('button');
    fireEvent.click(button);

    expect(screen.getByRole('button', { name: 'Write' })).toBe(button);
  });

  it('is whole in a server render and under StrictMode', () => {
    const server = renderToString(<Menu actions={{ scrim: true }} />);
    expect(server).toContain('data-placement="bottom-end"');
    const [, id] = /aria-controls="([^"]+)"/.exec(server) ?? [];
    expect(server).toContain(` id="${String(id)}"`);
    expect(server).toContain('aria-haspopup="menu"');
    expect(server).toContain('data-part="scrim"');

    render(
      <StrictMode>
        <Menu />
      </StrictMode>,
    );
    press(screen.getByRole('button'));
    expect(screen.getByRole('menuitem', { name: 'Order' })).toHaveFocus();
  });

  it('refuses a part written outside one', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);

    expect(() => render(<FabButton>New order</FabButton>)).toThrow('inside a Fab');
    error.mockRestore();
  });
});

function Single({ button, ...props }: FabProps & { readonly button?: FabButtonProps }) {
  return (
    <Fab {...props}>
      <FabButton {...button}>
        <FabIcon />
        <FabLabel>New order</FabLabel>
      </FabButton>
    </Fab>
  );
}

interface MenuProps extends FabProps {
  readonly actions?: FabActionsProps;
  readonly disabled?: boolean;
  readonly onAction?: () => void;
}

function Menu({ actions, disabled, onAction, ...props }: MenuProps) {
  return (
    <Fab {...props}>
      <FabButton>
        <FabIcon />
        <FabLabel>Create</FabLabel>
      </FabButton>
      <FabActions {...actions}>
        {['Order', 'Invoice', 'File'].map((label) => (
          <FabAction disabled={disabled && label === 'Invoice'} key={label} onClick={onAction}>
            <FabIcon />
            <FabLabel>{label}</FabLabel>
          </FabAction>
        ))}
      </FabActions>
    </Fab>
  );
}

function Swapping() {
  const [label, setLabel] = useState('New order');

  return (
    <Fab>
      <FabButton onClick={() => setLabel('Write')}>
        <FabLabel>{label}</FabLabel>
      </FabButton>
    </Fab>
  );
}

function press(element: HTMLElement) {
  fireEvent.click(element, { detail: 1 });
}

function root() {
  return document.querySelector('[data-ui="fab"]')!;
}

function shownFace() {
  return document
    .querySelector('[data-part="button"] [data-part="face"][data-shown]')
    ?.getAttribute('data-face');
}
