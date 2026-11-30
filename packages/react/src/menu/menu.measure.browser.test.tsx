import { render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import {
  Menu,
  MenuContent,
  MenuHeader,
  MenuItem,
  MenuItemDescription,
  MenuItemLabel,
  MenuTrigger,
} from './index';

afterEach(() => document.body.replaceChildren());

/**
 * The cap stood on the whole surface, so a shortcut or a value took its width
 * out of the label's: in a 224-pixel menu beside "Ctrl+Backspace" the label
 * column was 69 pixels, and "Notifications" and "dashboard" broke inside the
 * word. The measure is the label's own now, and what stands beside it adds.
 */
describe('the measure of a menu', () => {
  it('keeps every word of a label whole beside a shortcut and a value', async () => {
    render(
      <Menu defaultOpen>
        <MenuTrigger>Invoice</MenuTrigger>
        <MenuContent>
          <MenuItem shortcut="Mod+Enter">Open in new tab</MenuItem>
          <MenuItem>Pin to dashboard</MenuItem>
          <MenuItem shortcut="Mod+Backspace">Delete draft</MenuItem>
          <MenuItem meta="Operations">Notifications</MenuItem>
          <MenuHeader>
            <MenuItemLabel>Maria Chen</MenuItemLabel>
            <MenuItemDescription>maria.chen@northwind.example</MenuItemDescription>
          </MenuHeader>
        </MenuContent>
      </Menu>,
    );
    await waitFor(() => expect(document.querySelector('[role="menu"]')).not.toBeNull());
    await document.fonts.ready;

    const texts = [
      ...document.querySelectorAll<HTMLElement>(
        '[role="menu"] :is([data-part="label"], [data-part="description"])',
      ),
    ];
    const broken = texts.filter((text) => wordsBroken(text)).map((text) => text.textContent);

    expect(broken).toEqual([]);
  });

  it('wraps a label longer than its measure between words', async () => {
    render(
      <Menu defaultOpen>
        <MenuTrigger>Invoice</MenuTrigger>
        <MenuContent>
          <MenuItem shortcut="Mod+D">
            Duplicate the invoice with its lines, its customer and its terms into a new draft
          </MenuItem>
        </MenuContent>
      </Menu>,
    );
    await waitFor(() => expect(document.querySelector('[role="menu"]')).not.toBeNull());
    const label = document.querySelector<HTMLElement>('[role="menu"] [data-part="label"]')!;
    const measure = parseFloat(getComputedStyle(label).maxInlineSize);

    expect(label.getBoundingClientRect().width).toBeLessThanOrEqual(measure + 0.5);
    expect(lines(label)).toBeGreaterThan(1);
    expect(wordsBroken(label)).toBe(false);
  });
});

/** Whether a line of the element ends inside a word: two consecutive letters on two lines. */
function wordsBroken(element: HTMLElement): boolean {
  const node = element.firstChild;
  if (node?.nodeType !== Node.TEXT_NODE) return false;
  const text = node.textContent ?? '';
  const range = document.createRange();
  let lastTop: number | null = null;
  for (let index = 0; index < text.length; index++) {
    range.setStart(node, index);
    range.setEnd(node, index + 1);
    const top = range.getBoundingClientRect().top;
    if (lastTop !== null && top > lastTop + 1 && /\S/.test(text[index - 1]!)) return true;
    if (/\S/.test(text[index]!)) lastTop = top;
  }

  return false;
}

/** How many lines the element's text runs. */
function lines(element: HTMLElement): number {
  const range = document.createRange();
  range.selectNodeContents(element);
  const tops = new Set([...range.getClientRects()].map((rect) => Math.round(rect.top)));

  return tops.size;
}
