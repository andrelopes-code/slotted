import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { emptyGridView, serializeGridView } from '@slotted/core/grid';
import type { GridView, SavedViewsState } from '@slotted/core/grid';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { SlSavedViews } from './saved-views';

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

@Component({
  imports: [SlSavedViews],
  template: `<sl-saved-views [builtIn]="builtIn" [current]="current" [defaultState]="state" />`,
})
class Host {
  readonly builtIn = BUILT_IN;
  readonly current = MODIFIED;
  readonly state = STATE;
}

beforeEach(async () => {
  await page.viewport(393, 852);
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
});

afterEach(async () => {
  TestBed.resetTestingModule();
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: false });
  await page.viewport(412, 915);
});

/** The twin of `saved-views-sheet.browser.test.tsx` in `@slotted/react`. */
describe('naming a saved view on a phone', () => {
  it('saves a new view from a second sheet, the sheet of views kept open', async () => {
    await openViews();

    await userEvent.click(button('Save as new view…'));
    await expect.poll(() => nameSheet()).not.toBeNull();
    const field = nameSheet()!.querySelector('input')!;

    expect(panel().querySelector('[data-part="form"]')).toBeNull();
    await expect.poll(() => document.activeElement).toBe(field);

    await userEvent.keyboard('Overdue');
    await userEvent.click(button('Save view'));
    await expect.poll(() => nameSheet()).toBeNull();

    expect(panel().textContent).toContain('Overdue');
    expect(views().hasAttribute('data-open')).toBe(true);
  });

  it('renames from a second sheet, and Escape closes that one alone', async () => {
    await openViews();

    await userEvent.click(button('Actions for My region'));
    await expect.poll(() => menuItem('Rename')).toBeDefined();
    await userEvent.click(menuItem('Rename')!);
    await expect.poll(() => nameSheet()).not.toBeNull();

    expect(nameSheet()!.querySelector('[data-part="title"]')!.textContent?.trim()).toBe(
      'Rename My region',
    );
    expect(nameSheet()!.querySelector('input')!.value).toBe('My region');

    await userEvent.keyboard('{Escape}');
    await expect.poll(() => nameSheet()).toBeNull();

    expect(views().hasAttribute('data-open')).toBe(true);
  });
});

const trigger = () =>
  document.querySelector<HTMLElement>('sl-saved-views > [data-part="trigger"]')!;
const views = () => document.querySelector<HTMLElement>('[data-ui="popover"][data-part="root"]')!;
const panel = () => document.querySelector<HTMLElement>('[data-part="panel"]')!;
const nameSheet = () =>
  document.querySelector<HTMLElement>(
    '[data-ui="dialog"][data-presentation="sheet"][data-open] [data-part="content"]',
  );
const menuItem = (name: string) =>
  [...document.querySelectorAll<HTMLElement>('[role="menuitem"]')].find(
    (entry) => entry.textContent?.trim() === name,
  );
const button = (name: string) =>
  [...document.querySelectorAll<HTMLElement>('button')].find(
    (candidate) =>
      candidate.textContent?.trim() === name || candidate.getAttribute('aria-label') === name,
  )!;

async function openViews() {
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  await fixture.whenStable();

  await userEvent.click(trigger());
  await expect.poll(() => views()?.dataset['presentation']).toBe('sheet');
  await expect.poll(() => views().hasAttribute('data-open')).toBe(true);
  await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));
}
