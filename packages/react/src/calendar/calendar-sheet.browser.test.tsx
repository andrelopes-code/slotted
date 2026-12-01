import { render, screen } from '@testing-library/react';
import { page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import { Popover, PopoverBody, PopoverContent, PopoverLayer, PopoverTrigger } from '../popover';
import { Calendar } from './index';

afterEach(async () => {
  await page.viewport(412, 915);
});

describe('a calendar in a sheet', () => {
  it('spreads its columns over the sheet, centred', async () => {
    await page.viewport(393, 852);
    render(
      <Popover presentation="auto">
        <PopoverTrigger>Pick</PopoverTrigger>
        <PopoverLayer>
          <PopoverContent aria-label="Period">
            <PopoverBody>
              <Calendar selectionMode="range" />
            </PopoverBody>
          </PopoverContent>
        </PopoverLayer>
      </Popover>,
    );

    await userEvent.click(screen.getByRole('button', { name: 'Pick' }));
    const grid = await screen.findByRole('grid');
    await expect.poll(() => grid.getBoundingClientRect().width).toBeGreaterThan(0);

    const body = grid.closest<HTMLElement>('[data-part-body]')!;
    const content = contentBox(body);
    const row = grid.querySelector('tbody tr')!;
    const first = row.firstElementChild!.getBoundingClientRect();
    const last = row.lastElementChild!.getBoundingClientRect();

    expect(Math.abs(first.left - content.left - (content.right - last.right))).toBeLessThanOrEqual(
      1,
    );
    expect(Math.abs(grid.getBoundingClientRect().width - content.width)).toBeLessThanOrEqual(1);
  });
});

function contentBox(element: HTMLElement) {
  const box = element.getBoundingClientRect();
  const style = getComputedStyle(element);
  const left = box.left + parseFloat(style.borderLeftWidth) + parseFloat(style.paddingLeft);
  const right = box.right - parseFloat(style.borderRightWidth) - parseFloat(style.paddingRight);

  return { left, right, width: right - left };
}
