import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { page } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { SlDrawer } from './drawer';
import type { DrawerChangeRequest } from './drawer-defaults';
import { SlDrawerBack, SlDrawerBody, SlDrawerHeader, SlDrawerTitle } from './drawer-parts';

@Component({
  standalone: true,
  imports: [SlDrawer, SlDrawerBack, SlDrawerBody, SlDrawerHeader, SlDrawerTitle],
  template: `<sl-drawer
    side="bottom"
    size="content"
    [(open)]="open"
    (openChangeRequest)="requests.push($event)"
  >
    <header slDrawerHeader>
      @if (back()) {
        <button slDrawerBack></button>
      }
      <h2 slDrawerTitle>Payee</h2>
    </header>
    <div slDrawerBody>Rows</div>
  </sl-drawer>`,
})
class SheetHost {
  readonly open = signal(true);
  readonly back = signal(false);
  readonly requests: DrawerChangeRequest[] = [];
}

/** #254: the twin of the way-back case in `drawer-sheet-parts.browser.test.tsx` of `@slotted/react`. */
describe('the way back of a sheet opened over another', () => {
  beforeEach(async () => {
    await page.viewport(393, 852);
  });

  afterEach(async () => {
    TestBed.resetTestingModule();
    await page.viewport(412, 915);
  });

  it('stands on the title’s line, centred on its capitals, and closes with back', async () => {
    const plain = await mount(false);
    const plainHeight = header().getBoundingClientRect().height;
    plain.destroy();

    const fixture = await mount(true);
    const back = header().querySelector('[data-part="back"]')!.getBoundingClientRect();
    const title = header().querySelector('[data-part="title"]')!.getBoundingClientRect();

    /* The title is trimmed to its capitals and padded back to one line: its box's middle is theirs. */
    expect(header().getBoundingClientRect().height).toBeCloseTo(plainHeight, 1);
    expect(back.right).toBeLessThanOrEqual(title.left);
    expect(
      Math.abs((back.top + back.bottom) / 2 - (title.top + title.bottom) / 2),
    ).toBeLessThanOrEqual(0.5);

    header().querySelector<HTMLElement>('[data-part="back"]')!.click();
    fixture.detectChanges();

    expect(fixture.componentInstance.open()).toBe(false);
    expect(fixture.componentInstance.requests.at(-1)?.reason).toBe('back');
  });
});

async function mount(back: boolean) {
  const fixture = TestBed.createComponent(SheetHost);

  fixture.componentInstance.back.set(back);
  fixture.detectChanges();
  TestBed.tick();
  await frames(30);

  return fixture;
}

function header() {
  return document.querySelector('[data-ui="drawer"] [data-part="header"]')!;
}

async function frames(count: number) {
  for (let index = 0; index < count; index += 1) {
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  }
}
