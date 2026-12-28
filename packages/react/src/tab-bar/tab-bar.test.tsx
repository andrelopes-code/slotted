import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import type { CSSProperties } from 'react';
import { useState } from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

import {
  TabBar,
  TabBarBadge,
  TabBarDefaultsProvider,
  TabBarIcon,
  TabBarItem,
  TabBarLabel,
  TabBarMore,
} from './index';
import type { TabBarMoreProps, TabBarProps } from './index';

describe('TabBar', () => {
  it('is a named landmark with one link per destination, and no tablist', () => {
    render(<Bar />);
    const bar = screen.getByRole('navigation', { name: 'Navigation' });

    expect(within(bar).getAllByRole('listitem')).toHaveLength(3);
    expect(within(bar).getByRole('link', { name: 'Orders' })).toHaveAttribute('href', '#orders');
    expect(screen.queryByRole('tablist')).toBeNull();
    expect(bar).toHaveAttribute('data-ui-tab-bar');
    expect(bar).toHaveAttribute('data-position', 'sticky');
  });

  it('takes the name the application writes, and its words from messages', () => {
    render(<Bar aria-label="Main" messages={{ more: 'Menu' }} more />);

    expect(screen.getByRole('navigation', { name: 'Main' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Menu' })).toBeInTheDocument();
  });

  it('marks the destination its value names, and moves it with a reason', () => {
    const onValueChange = vi.fn();
    render(<Bar defaultValue="overview" onValueChange={onValueChange} />);
    expect(link('Overview')).toHaveAttribute('aria-current', 'page');

    press(link('Orders'));

    expect(link('Orders')).toHaveAttribute('aria-current', 'page');
    expect(link('Overview')).not.toHaveAttribute('aria-current');
    expect(onValueChange).toHaveBeenCalledWith(
      'orders',
      expect.objectContaining({ reason: 'pointer' }),
    );

    fireEvent.click(link('Customers'));
    expect(onValueChange).toHaveBeenLastCalledWith(
      'customers',
      expect.objectContaining({ reason: 'keyboard' }),
    );
  });

  it('leaves the value to the application that owns it', () => {
    const onValueChange = vi.fn();
    render(<Bar value="overview" onValueChange={onValueChange} />);

    press(link('Orders'));

    expect(onValueChange).toHaveBeenCalledOnce();
    expect(link('Overview')).toHaveAttribute('aria-current', 'page');
  });

  it('stays where it is when a press opens the destination in another tab', () => {
    render(<Bar defaultValue="overview" />);

    fireEvent.click(link('Orders'), { ctrlKey: true, detail: 1 });

    expect(link('Overview')).toHaveAttribute('aria-current', 'page');
  });

  it('refuses the press on a disabled destination and keeps it reachable', () => {
    const onClick = vi.fn();
    const onValueChange = vi.fn();
    render(
      <TabBar onValueChange={onValueChange}>
        <TabBarItem disabled href="#reports" onClick={onClick} value="reports">
          <TabBarLabel>Reports</TabBarLabel>
        </TabBarItem>
      </TabBar>,
    );

    press(link('Reports'));

    expect(link('Reports')).toHaveAttribute('aria-disabled', 'true');
    expect(link('Reports')).toHaveAttribute('href', '#reports');
    expect(onClick).not.toHaveBeenCalled();
    expect(onValueChange).not.toHaveBeenCalled();
  });

  it('draws a button without an address, and the router link through render', () => {
    render(
      <TabBar>
        <TabBarItem value="search">
          <TabBarLabel>Search</TabBarLabel>
        </TabBarItem>
        <TabBarItem
          render={({ ref: _ref, ...props }) => (
            <a {...props} aria-current="page" data-router="" href="/orders" />
          )}
        >
          <TabBarLabel>Orders</TabBarLabel>
        </TabBarItem>
      </TabBar>,
    );

    expect(screen.getByRole('button', { name: 'Search' })).toHaveAttribute('type', 'button');
    expect(link('Orders')).toHaveAttribute('data-router');
    expect(link('Orders')).toHaveAttribute('data-part-link');
  });

  it('reads the badge after the label, as one name', () => {
    render(
      <TabBar>
        <TabBarItem href="#orders">
          <TabBarIcon />
          <TabBarLabel>Orders</TabBarLabel>
          <TabBarBadge count={128}> unread</TabBarBadge>
        </TabBarItem>
      </TabBar>,
    );

    expect(link('Orders 99+ unread')).toBeInTheDocument();
  });

  it('takes from the provider what it does not state itself', () => {
    render(
      <TabBarDefaultsProvider hideOnScroll material size="lg" variant="floating">
        <Bar size="sm" />
      </TabBarDefaultsProvider>,
    );
    const bar = screen.getByRole('navigation');

    expect(bar).toHaveAttribute('data-size', 'sm');
    expect(bar).toHaveAttribute('data-variant', 'floating');
    expect(bar).toHaveAttribute('data-material', '');
  });

  it('renders on the server with the current destination in place', () => {
    const html = renderToString(<Bar defaultValue="orders" more />);

    expect(html).toContain('aria-current="page"');
    expect(html).toContain('data-part-more=""');
  });

  it('refuses an item outside a bar', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});

    expect(() => render(<TabBarItem href="#a">A</TabBarItem>)).toThrow(/inside a TabBar/);
    error.mockRestore();
  });
});

describe('TabBarMore', () => {
  it('opens the other destinations in a dialog, and closes it with the reason select', async () => {
    const onOpenChange = vi.fn();
    render(<Bar defaultValue="overview" more={{ onOpenChange }} />);
    const more = screen.getByRole('button', { name: 'More' });
    expect(more).toHaveAttribute('aria-haspopup', 'dialog');
    expect(more).toHaveAttribute('aria-expanded', 'false');

    press(more);
    const sheet = await screen.findByRole('dialog', { name: 'More' });
    press(within(sheet).getByRole('link', { name: 'Reports' }));

    expect(onOpenChange.mock.calls.map(([next, request]) => [next, request.reason])).toEqual([
      [true, 'pointer'],
      [false, 'select'],
    ]);
    await waitFor(() => expect(more).toHaveAttribute('data-current'));
    expect(link('Overview')).not.toHaveAttribute('aria-current');
  });

  it('is current from the start for a destination of its own, whoever marks it', async () => {
    const { rerender } = render(<Bar more value="billing" />);
    const more = screen.getByRole('button', { name: 'More' });
    expect(more).toHaveAttribute('data-current');

    await act(async () => rerender(<Bar more value="orders" />));
    expect(more).not.toHaveAttribute('data-current');
  });

  it('leaves whether it is open to the application that owns it', async () => {
    function Owned() {
      const [open, setOpen] = useState(true);

      return <Bar more={{ onOpenChange: setOpen, open }} />;
    }
    render(<Owned />);
    const more = screen.getByRole('button', { name: 'More' });
    expect(more).toHaveAttribute('aria-expanded', 'true');

    fireEvent.keyDown(document.activeElement ?? document.body, { key: 'Escape' });

    await waitFor(() => expect(more).toHaveAttribute('aria-expanded', 'false'));
  });

  it('styles the sheet, which stands outside the bar, through panelProps', () => {
    const style = { '--slotted-tab-bar-current-color': 'teal' } as CSSProperties;
    render(<Bar more={{ defaultOpen: true, panelProps: { className: 'brand', style } }} />);
    const panel = screen.getByRole('dialog', { name: 'More' });

    expect(panel).toHaveClass('brand');
    expect(panel.style.getPropertyValue('--slotted-tab-bar-current-color')).toBe('teal');
    expect(within(panel).getByRole('link', { name: 'Reports' })).toBeInTheDocument();
  });

  it('carries a badge of its own in its name', () => {
    render(<Bar more={{ badge: <TabBarBadge count={2}> updates</TabBarBadge> }} />);

    expect(screen.getByRole('button', { name: 'More 2 updates' })).toBeInTheDocument();
  });
});

function Bar({ more, ...props }: TabBarProps & { more?: TabBarMoreProps | true }) {
  return (
    <TabBar {...props}>
      {['Overview', 'Orders', 'Customers'].map(destination)}

      {more !== undefined && (
        <TabBarMore {...(more === true ? {} : more)}>
          {['Reports', 'Billing'].map(destination)}
        </TabBarMore>
      )}
    </TabBar>
  );
}

function destination(label: string) {
  const value = label.toLowerCase();

  return (
    <TabBarItem href={`#${value}`} key={value} value={value}>
      <TabBarIcon />
      <TabBarLabel>{label}</TabBarLabel>
    </TabBarItem>
  );
}

/** A pointer's press: the click reports its count, where a keyboard's reports none. */
function press(target: HTMLElement) {
  fireEvent.click(target, { detail: 1 });
}

function link(name: string) {
  return screen.getByRole('link', { name });
}
