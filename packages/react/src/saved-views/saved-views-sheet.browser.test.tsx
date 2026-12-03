import { emptyGridView, serializeGridView } from '@slotted/core/grid';
import type { GridView, SavedViewsState } from '@slotted/core/grid';
import { render, screen } from '@testing-library/react';
import { page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { SavedViews } from './saved-views';

/**
 * A name typed in the views' bottom sheet sat under the on-screen keyboard,
 * between rows that kept moving. On a phone the name is typed in a second
 * sheet over the first, the two actions on its footer.
 */
describe('naming a saved view on a phone', () => {
  beforeEach(async () => {
    await page.viewport(393, 852);
  });

  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it('saves a new view from a second sheet, the sheet of views kept open', async () => {
    render(<SavedViews builtIn={BUILT_IN} current={MODIFIED} defaultState={STATE} />);
    await openViews();

    await userEvent.click(screen.getByRole('button', { name: 'Save as new view…' }));
    const sheet = await screen.findByRole('dialog', { name: 'New view' });
    const field = sheet.querySelector('input')!;

    expect(sheet.closest('[data-presentation="sheet"]')).not.toBeNull();
    expect(panel().querySelector('[data-part="form"]')).toBeNull();
    await vi.waitFor(() => expect(document.activeElement).toBe(field));

    await userEvent.keyboard('Overdue');
    await userEvent.click(screen.getByRole('button', { name: 'Save view' }));
    await vi.waitFor(() => expect(screen.queryByRole('dialog', { name: 'New view' })).toBeNull());

    expect(item('Overdue')).toBeDefined();
    expect(views().hasAttribute('data-open')).toBe(true);
  });

  /* The error grows the sheet: laid out inside the resize observer's delivery, the
     growth reported "ResizeObserver loop completed with undelivered notifications". */
  it('refuses an empty name in the sheet, which grows without a resize loop', async () => {
    const loops: string[] = [];
    const listen = (event: ErrorEvent) => {
      if (event.message.includes('ResizeObserver loop')) loops.push(event.message);
    };
    window.addEventListener('error', listen);
    try {
      render(<SavedViews builtIn={BUILT_IN} current={MODIFIED} defaultState={STATE} />);
      await openViews();

      await userEvent.click(screen.getByRole('button', { name: 'Save as new view…' }));
      const sheet = await screen.findByRole('dialog', { name: 'New view' });
      await userEvent.click(screen.getByRole('button', { name: 'Save view' }));
      await new Promise((resolve) => setTimeout(resolve, 300));

      expect(sheet.textContent).toContain('Enter a name for the view');
      expect(sheet.isConnected).toBe(true);
      expect(loops).toEqual([]);
    } finally {
      window.removeEventListener('error', listen);
    }
  });

  it('renames from a second sheet, and Escape leaves it alone', async () => {
    render(<SavedViews builtIn={BUILT_IN} current={MODIFIED} defaultState={STATE} />);
    await openViews();

    await userEvent.click(screen.getByRole('button', { name: 'Actions for My region' }));
    await userEvent.click(await screen.findByRole('menuitem', { name: 'Rename' }));
    const sheet = await screen.findByRole('dialog', { name: 'Rename My region' });

    expect(sheet.querySelector('input')!.value).toBe('My region');

    await userEvent.keyboard('{Escape}');
    await vi.waitFor(() =>
      expect(screen.queryByRole('dialog', { name: 'Rename My region' })).toBeNull(),
    );

    expect(views().hasAttribute('data-open')).toBe(true);
    await vi.waitFor(() =>
      expect(document.activeElement).toBe(item('My region').querySelector('[data-part="actions"]')),
    );
  });

  it('names a view in the list on a wide screen', async () => {
    await page.viewport(1024, 852);
    render(<SavedViews builtIn={BUILT_IN} current={MODIFIED} defaultState={STATE} />);
    await userEvent.click(trigger());
    await vi.waitFor(() => expect(views().hasAttribute('data-open')).toBe(true));

    await userEvent.click(screen.getByRole('button', { name: 'Save as new view…' }));

    expect(panel().querySelector('[data-part="form"]')).not.toBeNull();
    expect(screen.queryByRole('dialog', { name: 'New view' })).toBeNull();
  });
});

const BUILT_IN: GridView = emptyGridView();
const MODIFIED: GridView = { ...BUILT_IN, query: { ...BUILT_IN.query, search: 'late' } };

const STATE: SavedViewsState = {
  views: [
    { id: 'region', name: 'My region', view: serializeGridView(BUILT_IN) },
    { id: 'high', name: 'High value', view: serializeGridView(BUILT_IN) },
  ],
  defaultId: null,
  activeId: null,
};

const trigger = () =>
  document.querySelector<HTMLElement>('[data-ui="saved-views"] > [data-part="trigger"]')!;
const views = () => document.querySelector<HTMLElement>('[data-ui="popover"][data-part="root"]')!;
const panel = () => document.querySelector<HTMLElement>('[data-part="panel"]')!;
const item = (name: string) =>
  [...panel().querySelectorAll<HTMLElement>('[data-part="item"]')].find((node) =>
    node.textContent?.includes(name),
  )!;

async function openViews() {
  await userEvent.click(trigger());
  await vi.waitFor(() => expect(views().dataset['presentation']).toBe('sheet'));
  await vi.waitFor(() => expect(views().hasAttribute('data-open')).toBe(true));
  await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));
}
