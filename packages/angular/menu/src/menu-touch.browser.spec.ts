import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { SlMenu } from './menu';
import { SlMenuItem } from './menu-items';
import { SlMenuTrigger } from './menu-trigger';

@Component({
  imports: [SlMenu, SlMenuItem, SlMenuTrigger],
  template: `
    <button data-testid="sheet" [slMenuTriggerFor]="sheet">Row actions</button>
    <sl-menu #sheet presentation="auto">
      <button slMenuItem>Edit</button>
      <button slMenuItem>Duplicate</button>
      <button slMenuItem>Delete</button>
    </sl-menu>
    <button data-testid="popover" [slMenuTriggerFor]="anchored">Order actions</button>
    <sl-menu #anchored>
      <button slMenuItem>Edit</button>
      <button slMenuItem>Duplicate</button>
      <button slMenuItem>Delete</button>
    </sl-menu>
  `,
})
class Host {}

beforeEach(async () => {
  await page.viewport(393, 852);
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: true, maxTouchPoints: 5 });
});

afterEach(async () => {
  TestBed.resetTestingModule();
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: false });
  await page.viewport(412, 915);
});

/** The twin of "a menu opened by a touch" in `menu-sheet.browser.test.tsx` of `@slotted/react`. */
describe('a menu opened by a touch', () => {
  it.each([
    ['as a sheet', 'sheet', 'sheet'],
    ['anchored', 'popover', 'popover'],
  ] as const)(
    'highlights no item %s, and the arrows start from the top',
    async (_, trigger, presentation) => {
      const fixture = TestBed.createComponent(Host);
      fixture.detectChanges();
      await fixture.whenStable();

      await tap(document.querySelector(`[data-testid="${trigger}"]`)!);
      await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(true);
      await settle();
      const menu = layer()!.querySelector<HTMLElement>('[role="menu"]')!;

      expect(layer()!.dataset['presentation']).toBe(presentation);
      expect(document.activeElement).toBe(menu);
      expect(menu.querySelector('[role="menuitem"]:focus')).toBeNull();

      await userEvent.keyboard('{ArrowDown}');

      expect(document.activeElement?.textContent?.trim()).toBe('Edit');
    },
  );
});

const layer = () => document.querySelector<HTMLElement>('[data-ui="menu"][data-open]');

async function settle() {
  for (let index = 0; index < 5; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
  await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));
}

/** A touch through the browser's input pipeline, carried through the frame's scale. */
async function tap(element: Element) {
  const rect = element.getBoundingClientRect();
  const frame = window.frameElement?.getBoundingClientRect();
  const scale = frame === undefined ? 1 : frame.width / window.innerWidth;
  const x = (frame?.left ?? 0) + (rect.left + rect.width / 2) * scale;
  const y = (frame?.top ?? 0) + (rect.top + rect.height / 2) * scale;
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await new Promise((resolve) => requestAnimationFrame(resolve));
}
