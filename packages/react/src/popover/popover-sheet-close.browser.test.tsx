import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import {
  Popover,
  PopoverActions,
  PopoverBody,
  PopoverClose,
  PopoverContent,
  PopoverFooter,
  PopoverHeader,
  PopoverLayer,
  PopoverTitle,
  PopoverTrigger,
} from './index';

afterEach(async () => {
  await page.viewport(412, 915);
});

const LABELLED = (
  <PopoverContent aria-label="Committed income">
    <PopoverBody>Text</PopoverBody>
  </PopoverContent>
);

const HEADED = (
  <PopoverContent>
    <PopoverHeader>
      <PopoverTitle>Committed income</PopoverTitle>
      <PopoverClose />
    </PopoverHeader>
    <PopoverBody>Text</PopoverBody>
  </PopoverContent>
);

/* The bar a phone app draws over its content: close, a centred title, a reload. */
const CENTRED = (
  <PopoverContent>
    <PopoverHeader align="center">
      <PopoverClose />
      <PopoverTitle>Committed income</PopoverTitle>
      <PopoverActions>
        <button type="button">Reload</button>
      </PopoverActions>
    </PopoverHeader>
    <PopoverBody>Text</PopoverBody>
  </PopoverContent>
);

const FOOTED = (
  <PopoverContent aria-label="Committed income">
    <PopoverBody>Text</PopoverBody>
    <PopoverFooter>
      <button type="button">Cancel</button>
      <button type="button">Apply</button>
    </PopoverFooter>
  </PopoverContent>
);

async function open(content: ReactNode) {
  render(
    <Popover presentation="auto">
      <PopoverTrigger>Help</PopoverTrigger>
      <PopoverLayer>{content}</PopoverLayer>
    </Popover>,
  );
  await userEvent.click(screen.getByRole('button', { name: 'Help' }));
  await expect.poll(() => document.querySelector('[data-part="content"]')).toBeTruthy();
}

describe('the close control of a popover sheet', () => {
  it.each([
    ['labelled', LABELLED],
    ['headed', HEADED],
  ] as const)('stands in a footer of its own, full width (%s)', async (_, content) => {
    await page.viewport(393, 852);
    await open(content);

    expect(document.querySelector('[data-part="header"] [data-part="close"]')).toBeNull();
    const closes = document.querySelectorAll<HTMLElement>(
      '[data-part="footer"] [data-part="close"]',
    );
    expect(closes).toHaveLength(1);
    const close = closes[0]!;
    expect(close.textContent).toBe('Close');
    const footer = close.closest<HTMLElement>('[data-part="footer"]')!;
    expect(
      Math.abs(close.getBoundingClientRect().width - contentWidth(footer)),
    ).toBeLessThanOrEqual(1);

    close.click();

    await expect.poll(() => document.querySelector('[data-part="content"]')).toBeNull();
  });

  it('stands before a centred title, with the actions after it and no second way out', async () => {
    await page.viewport(393, 852);
    await open(CENTRED);
    const header = document.querySelector<HTMLElement>('[data-part="header"]')!;
    const close = header.querySelector<HTMLElement>('[data-part="close"]')!;
    const title = header.querySelector<HTMLElement>('[data-part="title"]')!;
    const actions = header.querySelector<HTMLElement>('[data-part="actions"]')!;
    const centre = (box: DOMRect) => box.left + box.width / 2;

    expect(header.dataset['align']).toBe('center');
    expect(close.getBoundingClientRect().right).toBeLessThanOrEqual(
      title.getBoundingClientRect().left,
    );
    expect(actions.getBoundingClientRect().left).toBeGreaterThanOrEqual(
      title.getBoundingClientRect().right,
    );
    expect(
      Math.abs(centre(title.getBoundingClientRect()) - centre(header.getBoundingClientRect())),
    ).toBeLessThanOrEqual(1);
    const automatic = document.querySelector<HTMLElement>('[data-part="footer"][data-automatic]');
    expect(automatic === null || getComputedStyle(automatic).display === 'none').toBe(true);
  });

  it('adds none to a footer of the consumer', async () => {
    await page.viewport(393, 852);
    await open(FOOTED);

    expect(document.querySelectorAll('[data-part="close"]')).toHaveLength(0);
    expect(document.querySelectorAll('[data-part="footer"]')).toHaveLength(1);
  });

  it('stays in the header of an anchored popover on a fine pointer', async () => {
    await page.viewport(1280, 800);
    await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: false });
    try {
      await open(HEADED);

      expect(document.querySelector('[data-part="header"] [data-part="close"]')).not.toBeNull();
      expect(document.querySelector('[data-part="footer"]')).toBeNull();
    } finally {
      await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: true });
    }
  });
});

function contentWidth(element: HTMLElement) {
  const style = getComputedStyle(element);

  return element.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
}
