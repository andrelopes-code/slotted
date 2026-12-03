import { render, screen } from '@testing-library/react';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';

import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './index';
import type { DialogFullScreen, DialogPresentation } from './index';

type OnOpenChange = (open: boolean, request: { reason: string }) => void;

const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

afterEach(async () => {
  await page.viewport(412, 915);
});

/**
 * `presentation="auto"`, the default, draws a modal dialog as a bottom sheet
 * on a phone: the viewport is the sheet's panel, on the bottom edge and as wide
 * as the screen, and a hand that pulls it down closes the dialog.
 */
describe('a dialog on a phone', () => {
  it('is a bottom sheet by default, its footer in sight', async () => {
    await open();

    const layer = sheetLayer();
    const panel = sheetPanel();
    const footer = panel.querySelector<HTMLElement>('[data-part="footer"]')!;

    expect(layer.getAttribute('data-sheet')).toBe('panel');
    expect(panel.querySelector(':scope > [data-part="grip"]')).not.toBeNull();
    expect(Math.round(panel.getBoundingClientRect().bottom)).toBe(window.innerHeight);
    expect(Math.round(panel.getBoundingClientRect().width)).toBe(window.innerWidth);
    expect(footer.getBoundingClientRect().bottom).toBeLessThanOrEqual(window.innerHeight);
  });

  it('draws no ✕ in the header, and no Close beside a footer of its own', async () => {
    await open();

    const close = sheetPanel().querySelector<HTMLElement>(
      '[data-part="header"] [data-part="close"]',
    )!;
    const automatic = sheetPanel().querySelector<HTMLElement>(
      '[data-part="footer"][data-automatic]',
    )!;

    expect(getComputedStyle(close).display).toBe('none');
    expect(getComputedStyle(automatic).display).toBe('none');
  });

  it('draws a full-width Close when it has no footer, which closes with dismiss', async () => {
    const onOpenChange = await open({ footer: false });
    const close = sheetPanel().querySelector<HTMLElement>(
      '[data-part="footer"][data-automatic] [data-part="close"]',
    )!;

    expect(close.getBoundingClientRect().width).toBeGreaterThan(sheetPanel().clientWidth * 0.8);

    await userEvent.click(close);

    expect(onOpenChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: 'dismiss' }),
    );
  });

  it('draws the ✕ of a centred header before the title, and no automatic Close', async () => {
    const onOpenChange = await open({ align: 'center', footer: false });
    const header = sheetPanel().querySelector<HTMLElement>('[data-part="header"]')!;
    const close = header.querySelector<HTMLElement>('[data-part="close"]')!;
    const title = header.querySelector<HTMLElement>('[data-part="title"]')!;
    const automatic = sheetPanel().querySelector<HTMLElement>(
      '[data-part="footer"][data-automatic]',
    )!;
    const panel = sheetPanel().getBoundingClientRect();
    const words = title.getBoundingClientRect();

    expect(getComputedStyle(close).display).not.toBe('none');
    expect(getComputedStyle(automatic).display).toBe('none');
    expect(close.getBoundingClientRect().right).toBeLessThanOrEqual(words.left);
    expect(Math.abs(words.left + words.width / 2 - (panel.left + panel.width / 2))).toBeLessThan(2);
    expect(close.getBoundingClientRect().height).toBeGreaterThanOrEqual(24);

    await userEvent.click(close);

    expect(onOpenChange).toHaveBeenCalledWith(false, expect.anything());
  });

  it('stays a dialog under presentation="dialog"', async () => {
    await open({ presentation: 'dialog' });

    expect(layer().getAttribute('data-presentation')).toBe('dialog');
    expect(layer().querySelector('[data-part="grip"]')).toBeNull();
  });

  it('stays a full-screen dialog under fullScreen="always"', async () => {
    await open({ fullScreen: 'always' });

    expect(layer().getAttribute('data-presentation')).toBe('dialog');
  });

  it('stays a dialog when it is not modal', async () => {
    await open({ modal: false });

    expect(layer().getAttribute('data-presentation')).toBe('dialog');
  });

  it('closes with pointer when a hand pulls it down past half its height', async () => {
    const onOpenChange = await open();
    const panel = sheetPanel();
    const top = panel.getBoundingClientRect().top;
    const x = panel.getBoundingClientRect().left + panel.offsetWidth / 2;

    await touch('touchStart', x, top + 12);
    for (let step = 1; step <= 10; step += 1) {
      await touch('touchMove', x, top + 12 + step * 40);
      await frame();
    }
    await touch('touchEnd', x, top + 412);

    await vi.waitFor(() =>
      expect(onOpenChange).toHaveBeenCalledWith(
        false,
        expect.objectContaining({ reason: 'pointer' }),
      ),
    );
  });

  it('goes on down with the touch that scrolled its content back to the top', async () => {
    await open({ rows: 60 });
    const panel = sheetPanel();
    const x = panel.getBoundingClientRect().left + panel.offsetWidth / 2;

    /* A push up takes the sheet to the top of the screen and goes on into the content. */
    await touch('touchStart', x, 620);
    for (let step = 1; step <= 10; step += 1) await touch('touchMove', x, 620 - step * 30);
    await touch('touchEnd', x, 320);
    await expect.poll(() => sheetLayer().hasAttribute('data-sheet-content')).toBe(true);
    const read = panel.getBoundingClientRect().top;
    expect(read).toBeLessThan(0);

    /* One touch down: the content first, then the sheet under the same finger. */
    await touch('touchStart', x, 300);
    for (let step = 1; step <= 12; step += 1) await touch('touchMove', x, 300 + step * 40);

    expect(panel.getBoundingClientRect().top).toBeGreaterThan(150);

    await touch('touchEnd', x, 780);
  });

  it('keeps its header at the top and its footer at the foot while the content scrolls', async () => {
    await open({ rows: 60 });
    const panel = sheetPanel();
    const x = panel.getBoundingClientRect().left + panel.offsetWidth / 2;

    await touch('touchStart', x, 620);
    for (let step = 1; step <= 10; step += 1) await touch('touchMove', x, 620 - step * 30);
    await touch('touchEnd', x, 320);
    await expect.poll(() => sheetLayer().hasAttribute('data-sheet-content')).toBe(true);

    const header = panel.querySelector<HTMLElement>('[data-part="header"]')!;
    const footer = panel.querySelector<HTMLElement>('[data-part="footer"]')!;

    expect(Math.round(header.getBoundingClientRect().top)).toBe(0);
    expect(Math.round(footer.getBoundingClientRect().bottom)).toBe(window.innerHeight);
  });
});

describe('a dialog on a wide screen', () => {
  it('is a dialog under presentation="auto"', async () => {
    await open({ width: 1024 });

    expect(layer().getAttribute('data-presentation')).toBe('dialog');
  });
});

interface OpenOptions {
  align?: 'start' | 'center';
  footer?: boolean;
  fullScreen?: DialogFullScreen;
  modal?: boolean;
  presentation?: DialogPresentation;
  /** Rows of text in the body: enough of them make the content taller than the screen. */
  rows?: number;
  width?: number;
}

async function open({
  align = 'start',
  footer = true,
  fullScreen,
  modal = true,
  presentation,
  rows = 0,
  width = 393,
}: OpenOptions = {}) {
  await page.viewport(width, 852);
  const onOpenChange = vi.fn<OnOpenChange>();
  render(
    <Dialog
      {...(fullScreen === undefined ? {} : { fullScreen })}
      modal={modal}
      onOpenChange={onOpenChange}
      {...(presentation === undefined ? {} : { presentation })}
    >
      <DialogTrigger>Rename</DialogTrigger>
      <DialogContent>
        <DialogHeader align={align}>
          <DialogTitle>Rename the board</DialogTitle>
          <DialogClose />
        </DialogHeader>
        <DialogBody>
          <input aria-label="Name" />
          {Array.from({ length: rows }, (_, index) => (
            <p key={index}>{`Line item ${String(index + 1)}`}</p>
          ))}
        </DialogBody>
        {footer && (
          <DialogFooter>
            <button type="button">Save</button>
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>,
  );
  await userEvent.click(screen.getByRole('button', { name: 'Rename' }));
  await expect.poll(() => layer().hasAttribute('data-open')).toBe(true);
  for (let index = 0; index < 5; index += 1) await frame();
  await Promise.all(document.getAnimations().map((animation) => animation.finished));
  onOpenChange.mockClear();

  return onOpenChange;
}

function layer() {
  return document.querySelector<HTMLElement>('[data-ui="dialog"]')!;
}

function sheetLayer() {
  return document.querySelector<HTMLElement>('[data-ui="dialog"][data-presentation="sheet"]')!;
}

function sheetPanel() {
  return sheetLayer().querySelector<HTMLElement>(':scope > [data-part="viewport"]')!;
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
