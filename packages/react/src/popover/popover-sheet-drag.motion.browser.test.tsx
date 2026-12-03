import { render, screen } from '@testing-library/react';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  Popover,
  PopoverBody,
  PopoverContent,
  PopoverHeader,
  PopoverLayer,
  PopoverTitle,
  PopoverTrigger,
} from './index';

type OnOpenChange = (open: boolean, request: { reason: string }) => void;

const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

afterEach(async () => {
  await page.viewport(412, 915);
});

/**
 * A popover sheet follows a touch anywhere on it, as the drawer's and the
 * dialog's do. The panel and its body are one scroll: a push up takes the
 * sheet to the top of the screen and goes on into the body, and one touch down
 * brings the body back to its top and the sheet down after it.
 */
describe('a popover sheet pulled by its body', () => {
  it('follows the finger and closes past half its height', async () => {
    const onOpenChange = await open(8);
    const content = sheetContent();
    const top = content.getBoundingClientRect().top;
    const x = content.getBoundingClientRect().left + content.offsetWidth / 2;

    /* The sheet moves on the platform's scroll: a frame between moves lets the page read where it is. */
    await touch('touchStart', x, top + 160);
    for (let step = 1; step <= 10; step += 1) {
      await touch('touchMove', x, top + 160 + step * 30);
      await frame();
    }
    const held = content.getBoundingClientRect().top;
    await touch('touchEnd', x, top + 460);

    expect(held - top).toBeGreaterThan(200);
    await vi.waitFor(() =>
      expect(onOpenChange).toHaveBeenCalledWith(
        false,
        expect.objectContaining({ reason: 'pointer' }),
      ),
    );
  });

  it('goes on down with the touch that scrolled its body back to the top', async () => {
    await open(60);
    const content = sheetContent();
    const layer = content.parentElement!;
    const x = content.getBoundingClientRect().left + content.offsetWidth / 2;

    /* A push up takes the sheet to the top of the screen and goes on into the body. */
    await touch('touchStart', x, 620);
    for (let step = 1; step <= 10; step += 1) await touch('touchMove', x, 620 - step * 30);
    await touch('touchEnd', x, 320);
    await expect.poll(() => layer.hasAttribute('data-sheet-content')).toBe(true);
    expect(content.getBoundingClientRect().top).toBeLessThan(0);

    /* One touch down: the body first, then the sheet under the same finger. */
    await touch('touchStart', x, 300);
    for (let step = 1; step <= 12; step += 1) await touch('touchMove', x, 300 + step * 40);

    expect(content.getBoundingClientRect().top).toBeGreaterThan(150);

    await touch('touchEnd', x, 780);
  });

  it('keeps its header at the top while the body scrolls under it', async () => {
    await open(60);
    const content = sheetContent();
    const layer = content.parentElement!;
    const x = content.getBoundingClientRect().left + content.offsetWidth / 2;

    await touch('touchStart', x, 620);
    for (let step = 1; step <= 10; step += 1) await touch('touchMove', x, 620 - step * 30);
    await touch('touchEnd', x, 320);
    await expect.poll(() => layer.hasAttribute('data-sheet-content')).toBe(true);
    const header = content.querySelector<HTMLElement>('[data-part="header"]')!;
    const footer = content.querySelector<HTMLElement>('[data-part="footer"]')!;

    expect(Math.round(header.getBoundingClientRect().top)).toBe(0);
    expect(Math.round(footer.getBoundingClientRect().bottom)).toBe(window.innerHeight);
  });

  it('still closes from its grip', async () => {
    const onOpenChange = await open(8);
    const grip = sheetContent()
      .querySelector<HTMLElement>('[data-part="grip"]')!
      .getBoundingClientRect();
    const x = grip.left + grip.width / 2;
    const y = grip.top + grip.height / 2;

    await touch('touchStart', x, y);
    for (let step = 1; step <= 10; step += 1) {
      await touch('touchMove', x, y + step * 40);
      await frame();
    }
    await touch('touchEnd', x, y + 400);

    await vi.waitFor(() =>
      expect(onOpenChange).toHaveBeenCalledWith(
        false,
        expect.objectContaining({ reason: 'pointer' }),
      ),
    );
  });
});

async function open(rows: number) {
  await page.viewport(393, 852);
  const onOpenChange = vi.fn<OnOpenChange>();
  render(
    <Popover onOpenChange={onOpenChange} presentation="auto" size="lg">
      <PopoverTrigger>Period</PopoverTrigger>
      <PopoverLayer>
        <PopoverContent>
          <PopoverHeader>
            <PopoverTitle>Choose a period</PopoverTitle>
          </PopoverHeader>
          <PopoverBody>
            {Array.from({ length: rows }, (_, index) => (
              <p key={index}>Period {index + 1}</p>
            ))}
          </PopoverBody>
        </PopoverContent>
      </PopoverLayer>
    </Popover>,
  );
  await userEvent.click(screen.getByRole('button', { name: 'Period' }));
  await expect.poll(() => document.querySelector('[data-presentation="sheet"]')).toBeTruthy();
  for (let index = 0; index < 5; index += 1) await frame();
  await Promise.all(document.getAnimations().map((animation) => animation.finished));
  onOpenChange.mockClear();

  return onOpenChange;
}

function sheetContent() {
  return document.querySelector<HTMLElement>(
    '[data-ui="popover"][data-presentation="sheet"] > [data-part="content"]',
  )!;
}

async function touch(type: 'touchStart' | 'touchMove' | 'touchEnd', x: number, y: number) {
  const frameBox = window.frameElement?.getBoundingClientRect();
  await cdp().send('Input.dispatchTouchEvent', {
    type,
    touchPoints:
      type === 'touchEnd' ? [] : [{ x: (frameBox?.left ?? 0) + x, y: (frameBox?.top ?? 0) + y }],
  });
  await frame();
}
