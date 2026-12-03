import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { SlButton } from '@slotted/angular/button';
import type { GridColumn } from '@slotted/core/grid';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { SlColumnManager, SlColumnManagerTrigger } from './column-manager';
import type { ColumnManagerPresentation } from './column-manager-defaults';

const COLUMNS: GridColumn[] = Array.from({ length: 40 }, (_, index) => ({
  id: `c${String(index + 1)}`,
  label: `Column ${String(index + 1)}`,
}));

@Component({
  imports: [SlButton, SlColumnManager, SlColumnManagerTrigger],
  template: `
    <button slButton slColumnManagerTrigger [slColumnManagerTriggerFor]="manager" type="button">
      Columns
    </button>
    <sl-column-manager
      #manager="slColumnManager"
      apply="confirm"
      [columns]="columns"
      [presentation]="presentation()"
    />
  `,
})
class Host {
  readonly columns = COLUMNS;
  readonly presentation = signal<ColumnManagerPresentation | undefined>(undefined);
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

/** The twin of `column-manager-sheet.browser.test.tsx` in `@slotted/react`. */
describe('the column manager on a phone', () => {
  it('is a bottom sheet with its footer at the foot of the screen, the keyboard down', async () => {
    await open();
    const root = document.querySelector<HTMLElement>('[data-ui="column-manager"]')!;
    const footer = root.querySelector<HTMLElement>('[data-part="footer"]')!;
    const list = root.querySelector<HTMLElement>('[data-part="list"]')!;

    expect(layer()!.dataset['presentation']).toBe('sheet');
    expect(Math.round(root.getBoundingClientRect().width)).toBe(393);
    expect(Math.round(footer.getBoundingClientRect().bottom)).toBe(852);
    expect(list.scrollHeight).toBe(list.clientHeight);
    expect(document.activeElement?.tagName).not.toBe('INPUT');
  });

  it('opens anchored onto its search field with presentation="popover"', async () => {
    const fixture = TestBed.createComponent(Host);
    fixture.componentInstance.presentation.set('popover');
    fixture.detectChanges();
    await fixture.whenStable();

    await userEvent.click(trigger());
    await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(true);

    expect(layer()!.dataset['presentation']).toBe('popover');
    await expect
      .poll(() => document.activeElement)
      .toBe(document.querySelector('[data-ui="column-manager"] [data-part="search"] input'));
  });
});

const trigger = () => document.querySelector<HTMLElement>('[data-column-manager-trigger]')!;
const layer = () => document.querySelector<HTMLElement>('[data-ui="popover"][data-part="root"]');

/** A finger on the trigger, as a phone opens it. */
async function open() {
  const fixture = TestBed.createComponent(Host);
  fixture.detectChanges();
  await fixture.whenStable();

  const rect = trigger().getBoundingClientRect();
  const frame = window.frameElement?.getBoundingClientRect();
  const scale = frame === undefined ? 1 : frame.width / window.innerWidth;
  const x = (frame?.left ?? 0) + (rect.left + Math.min(20, rect.width / 2)) * scale;
  const y = (frame?.top ?? 0) + (rect.top + rect.height / 2) * scale;
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await expect.poll(() => layer()?.hasAttribute('data-open') ?? false).toBe(true);
  for (let index = 0; index < 5; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
  await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));
}
