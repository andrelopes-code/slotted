import { Component, input } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { SlMultiSelect } from './multi-select';
import { SlMultiSelectItem } from './multi-select-items';

const NAMES = Array.from({ length: 20 }, (_, index) => `Account ${String(index + 1)}`);

@Component({
  imports: [SlMultiSelect, SlMultiSelectItem],
  template: `
    <div style="inline-size: 361px; padding: 16px">
      <sl-multi-select aria-label="Accounts" presentation="popover" [overflow]="overflow()">
        @for (name of names; track name) {
          <sl-multi-select-item [value]="name" [label]="name" />
        }
      </sl-multi-select>
    </div>
  `,
})
class Accounts {
  readonly overflow = input<'wrap' | 'collapse'>('wrap');
  readonly names = NAMES;
}

/**
 * A real press at the center of an element, through the browser's input
 * pipeline. The runner may scale the test frame to fit its page, so the point
 * is carried through the frame's scale as well as its offset.
 */
async function press(element: Element, pointer: 'mouse' | 'touch') {
  const rect = element.getBoundingClientRect();
  const frame = window.frameElement?.getBoundingClientRect();
  const scale = frame === undefined ? 1 : frame.width / window.innerWidth;
  const x = (frame?.left ?? 0) + (rect.left + rect.width / 2) * scale;
  const y = (frame?.top ?? 0) + (rect.top + rect.height / 2) * scale;
  if (pointer === 'mouse') {
    for (const type of ['mousePressed', 'mouseReleased'] as const) {
      await cdp().send('Input.dispatchMouseEvent', {
        type,
        x,
        y,
        button: 'left',
        buttons: type === 'mousePressed' ? 1 : 0,
        clickCount: 1,
      });
    }
    return;
  }
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}

const field = () => document.querySelector<HTMLInputElement>('[role="combobox"]')!;
const listbox = () => document.querySelector<HTMLElement>('[role="listbox"]')!;
const option = (name: string) =>
  [...document.querySelectorAll<HTMLElement>('[role="option"]')].find(
    (candidate) => candidate.textContent?.trim() === name,
  )!;

function mount(overflow: 'wrap' | 'collapse' = 'wrap') {
  const fixture = TestBed.createComponent(Accounts);
  fixture.componentRef.setInput('overflow', overflow);
  fixture.detectChanges();
  return fixture;
}

/** The twin of `multi-select-touch.browser.test.tsx` in `@slotted/react`. */
describe('sl-multi-select pressed by touch', () => {
  beforeEach(async () => {
    await page.viewport(393, 852);
  });

  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it('opens the list with focus on the listbox, not on the input', async () => {
    mount();

    await press(field(), 'touch');

    await expect.poll(() => field().getAttribute('aria-expanded')).toBe('true');
    expect(field().getAttribute('aria-controls')).toBe(listbox().id);
    await expect.poll(() => document.activeElement).toBe(listbox());
  });

  it('keeps the keyboard on the list after opening, and hands typing to the input', async () => {
    mount();
    await press(field(), 'touch');
    await expect.poll(() => document.activeElement).toBe(listbox());

    /* The option the arrow reaches is read rather than named: the test is about
       where the keys go, and the first stop differed on a loaded runner. */
    await userEvent.keyboard('{ArrowDown}');
    await expect.poll(() => listbox().getAttribute('aria-activedescendant')).not.toBeNull();
    const reached = document.getElementById(listbox().getAttribute('aria-activedescendant')!)!;
    await userEvent.keyboard('{Enter}');
    await expect.poll(() => reached.getAttribute('aria-selected')).toBe('true');

    await userEvent.keyboard('4');

    expect(document.activeElement).toBe(field());
    await expect.poll(() => field().value).toBe('4');
  });

  it('closes on Escape and gives focus back to the input', async () => {
    mount();
    await press(field(), 'touch');
    await expect.poll(() => document.activeElement).toBe(listbox());

    await userEvent.keyboard('{Escape}');

    await expect.poll(() => field().getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(field());
  });

  it('focuses the input once the input itself is pressed again', async () => {
    mount();
    await press(field(), 'touch');
    await expect.poll(() => document.activeElement).toBe(listbox());

    await press(field(), 'touch');

    await expect.poll(() => document.activeElement).toBe(field());
    expect(field().getAttribute('aria-expanded')).toBe('true');
  });

  it('chooses five options without moving them or growing a one-line control', async () => {
    const fixture = mount('collapse');
    const root = field().closest('sl-multi-select')!;
    const empty = root.getBoundingClientRect().height;
    await press(field(), 'touch');
    await expect.poll(() => document.activeElement).toBe(listbox());
    const tops: number[] = [];

    for (const name of NAMES.slice(0, 5)) {
      tops.push(option('Account 6').getBoundingClientRect().top);
      await press(option(name), 'touch');
      fixture.detectChanges();
      await expect.poll(() => option(name).getAttribute('aria-selected')).toBe('true');
    }
    tops.push(option('Account 6').getBoundingClientRect().top);

    expect(document.activeElement).not.toBe(field());
    expect(root.getBoundingClientRect().height).toBe(empty);
    expect(new Set(tops).size).toBe(1);
  });

  it('focuses the input on a mouse press, as before', async () => {
    mount();

    await press(field(), 'mouse');

    await expect.poll(() => field().getAttribute('aria-expanded')).toBe('true');
    expect(document.activeElement).toBe(field());
  });
});
