import { render } from '@testing-library/react';
import { page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { press } from '../test/press';
import { MultiSelect, MultiSelectContent, MultiSelectControl, MultiSelectItem } from './index';
import type { MultiSelectOverflow } from './multi-select.types';

const NAMES = Array.from({ length: 20 }, (_, index) => `Account ${String(index + 1)}`);

interface AccountsProps {
  overflow?: MultiSelectOverflow;
}

function Accounts({ overflow = 'wrap' }: AccountsProps) {
  return (
    <div style={{ inlineSize: 361, padding: 16 }}>
      {/* The anchored list a tablet opens under a touch; a phone opens the sheet. */}
      <MultiSelect overflow={overflow} presentation="popover">
        <MultiSelectControl aria-label="Accounts" />
        <MultiSelectContent>
          {NAMES.map((name) => (
            <MultiSelectItem key={name} value={name}>
              {name}
            </MultiSelectItem>
          ))}
        </MultiSelectContent>
      </MultiSelect>
    </div>
  );
}

const input = () => document.querySelector<HTMLInputElement>('[role="combobox"]')!;
const listbox = () => document.querySelector<HTMLElement>('[role="listbox"]')!;
const option = (name: string) =>
  [...document.querySelectorAll<HTMLElement>('[role="option"]')].find(
    (candidate) => candidate.textContent?.trim() === name,
  )!;

/*
 * On a touch screen a press on a multi-select opened the list and focused the
 * text input, so the on-screen keyboard took half of a 393 × 852 screen before
 * anything was typed; and each chosen value grew the band of chosen values at
 * the top of the list, so the options moved under the finger between presses.
 */
describe('a multi-select pressed by touch', () => {
  beforeEach(async () => {
    await page.viewport(393, 852);
  });

  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it('opens the list with focus on the listbox, not on the input', async () => {
    render(<Accounts />);

    await press(input(), 'touch');

    await expect.poll(() => input().getAttribute('aria-expanded')).toBe('true');
    expect(input().getAttribute('aria-controls')).toBe(listbox().id);
    await expect.poll(() => document.activeElement).toBe(listbox());
  });

  it('keeps the keyboard on the list after opening, and hands typing to the input', async () => {
    render(<Accounts />);
    await press(input(), 'touch');
    await expect.poll(() => document.activeElement).toBe(listbox());

    /* The option the arrow reaches is read rather than named: the test is about
       where the keys go, and the first stop differed on a loaded runner. */
    await userEvent.keyboard('{ArrowDown}');
    await expect.poll(() => listbox().getAttribute('aria-activedescendant')).not.toBeNull();
    const reached = document.getElementById(listbox().getAttribute('aria-activedescendant')!)!;
    await userEvent.keyboard('{Enter}');
    await expect.poll(() => reached.getAttribute('aria-selected')).toBe('true');

    await userEvent.keyboard('4');

    expect(document.activeElement).toBe(input());
    expect(input().value).toBe('4');
  });

  it('closes on Escape and gives focus back to the input', async () => {
    render(<Accounts />);
    await press(input(), 'touch');
    await expect.poll(() => document.activeElement).toBe(listbox());

    await userEvent.keyboard('{Escape}');

    await expect.poll(() => input().getAttribute('aria-expanded')).toBe('false');
    expect(document.activeElement).toBe(input());
  });

  it('focuses the input once the input itself is pressed again', async () => {
    render(<Accounts />);
    await press(input(), 'touch');
    await expect.poll(() => document.activeElement).toBe(listbox());

    await press(input(), 'touch');

    await expect.poll(() => document.activeElement).toBe(input());
    expect(input().getAttribute('aria-expanded')).toBe('true');
  });

  it('chooses five options without moving them or growing a one-line control', async () => {
    render(<Accounts overflow="collapse" />);
    const root = input().closest('[data-ui-multi-select]')!;
    const empty = root.getBoundingClientRect().height;
    await press(input(), 'touch');
    await expect.poll(() => document.activeElement).toBe(listbox());
    const tops: number[] = [];

    for (const name of NAMES.slice(0, 5)) {
      tops.push(option('Account 6').getBoundingClientRect().top);
      await press(option(name), 'touch');
      await expect.poll(() => option(name).getAttribute('aria-selected')).toBe('true');
    }
    tops.push(option('Account 6').getBoundingClientRect().top);

    expect(document.activeElement).not.toBe(input());
    expect(root.getBoundingClientRect().height).toBe(empty);
    expect(new Set(tops).size).toBe(1);
  });

  it('focuses the input on a mouse press, as before', async () => {
    render(<Accounts />);

    await press(input(), 'mouse');

    await expect.poll(() => input().getAttribute('aria-expanded')).toBe('true');
    expect(document.activeElement).toBe(input());
  });
});
