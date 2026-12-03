import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { cdp, page } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { SlDialog } from './dialog';
import { SlDialogBody, SlDialogClose, SlDialogHeader, SlDialogTitle } from './dialog-parts';

@Component({
  imports: [SlDialog, SlDialogBody, SlDialogClose, SlDialogHeader, SlDialogTitle],
  template: `
    <sl-dialog [(open)]="open">
      <header slDialogHeader [align]="align()">
        <h2 slDialogTitle>Rename the board</h2>
        <button slDialogClose></button>
      </header>
      <div slDialogBody><input aria-label="Name" /></div>
    </sl-dialog>
  `,
})
class Host {
  readonly align = signal<'start' | 'center'>('center');
  readonly open = signal(false);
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

/** The twin of the centred-header case in `dialog-sheet.browser.test.tsx` of `@slotted/react`. */
describe('the header of a dialog on a phone', () => {
  it('draws the ✕ of a centred header before the title, and no automatic Close', async () => {
    await open('center');
    const panel = sheetPanel();
    const close = panel.querySelector<HTMLElement>('[data-part="header"] [data-part="close"]')!;
    const title = panel.querySelector<HTMLElement>('[data-part="title"]')!;
    const automatic = panel.querySelector<HTMLElement>('[data-part="footer"][data-automatic]')!;
    const box = panel.getBoundingClientRect();
    const words = title.getBoundingClientRect();

    expect(getComputedStyle(close).display).not.toBe('none');
    expect(getComputedStyle(automatic).display).toBe('none');
    expect(close.getBoundingClientRect().right).toBeLessThanOrEqual(words.left);
    expect(Math.abs(words.left + words.width / 2 - (box.left + box.width / 2))).toBeLessThan(2);
  });

  it('draws no ✕ in a header set at the start, and the automatic Close instead', async () => {
    await open('start');
    const panel = sheetPanel();
    const close = panel.querySelector<HTMLElement>('[data-part="header"] [data-part="close"]')!;
    const automatic = panel.querySelector<HTMLElement>('[data-part="footer"][data-automatic]')!;

    expect(getComputedStyle(close).display).toBe('none');
    expect(getComputedStyle(automatic).display).not.toBe('none');
  });
});

const sheetPanel = () =>
  document.querySelector<HTMLElement>(
    '[data-ui="dialog"][data-presentation="sheet"] > [data-part="viewport"]',
  )!;

async function open(align: 'start' | 'center') {
  const fixture = TestBed.createComponent(Host);
  fixture.componentInstance.align.set(align);
  fixture.detectChanges();
  fixture.componentInstance.open.set(true);
  fixture.detectChanges();
  await fixture.whenStable();
  await expect
    .poll(() => document.querySelector('[data-ui="dialog"][data-presentation="sheet"][data-open]'))
    .not.toBeNull();
  await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));
}
