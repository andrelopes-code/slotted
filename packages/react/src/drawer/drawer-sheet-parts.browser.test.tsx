import { render } from '@testing-library/react';
import { cdp, page } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { FilterBar } from '../filter-bar';
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerFooter,
  DrawerHeader,
  DrawerPanel,
  DrawerResizer,
  DrawerTitle,
} from './index';
import type { DrawerProps } from './drawer.types';

const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

async function frames(count: number) {
  for (let index = 0; index < count; index += 1) await frame();
}

async function touch(type: 'touchStart' | 'touchMove' | 'touchEnd', x: number, y: number) {
  const frameBox = window.frameElement?.getBoundingClientRect();
  await cdp().send('Input.dispatchTouchEvent', {
    type,
    touchPoints:
      type === 'touchEnd' ? [] : [{ x: (frameBox?.left ?? 0) + x, y: (frameBox?.top ?? 0) + y }],
  });
}

/* The theme's motion tokens, which the test document does not load. */
beforeEach(async () => {
  await page.viewport(393, 852);
  document.documentElement.style.setProperty('--slotted-duration-short', '120ms');
  document.documentElement.style.setProperty('--slotted-duration-medium', '200ms');
  document.documentElement.style.setProperty('--slotted-duration-long', '320ms');
});

afterEach(async () => {
  document.documentElement.removeAttribute('style');
  await page.viewport(412, 915);
});

function sheet(props: Partial<DrawerProps> & { resizer?: boolean } = {}) {
  const { resizer = false, ...drawer } = props;
  render(
    <Drawer open side="bottom" size="content" {...drawer}>
      <DrawerPanel>
        {resizer ? <DrawerResizer /> : null}
        <DrawerHeader>
          <DrawerTitle>T</DrawerTitle>
        </DrawerHeader>
        <DrawerBody>
          <p style={{ blockSize: 200, margin: 0 }}>Body</p>
        </DrawerBody>
      </DrawerPanel>
    </Drawer>,
  );
}

describe('the grip of a bottom sheet', () => {
  it('is drawn without a DrawerResizer, and a pull from it closes the sheet', async () => {
    const onOpenChange = vi.fn();
    sheet({ onOpenChange });
    await frames(45);

    const grips = document.querySelectorAll('[data-part="resizer"] [data-part="grip"]');
    expect(grips).toHaveLength(1);

    const box = grips[0]!.getBoundingClientRect();
    const from = { x: box.left + box.width / 2, y: box.top + box.height / 2 };
    await touch('touchStart', from.x, from.y);
    for (let step = 1; step <= 6; step += 1) {
      await touch('touchMove', from.x, from.y + (400 * step) / 6);
      await frame();
    }
    await touch('touchEnd', from.x, from.y + 400);
    await frames(60);

    expect(onOpenChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: 'pointer' }),
    );
  });

  it('is drawn once when the consumer writes a DrawerResizer', async () => {
    sheet({ resizer: true });
    await frames(5);

    expect(document.querySelectorAll('[data-part="resizer"]')).toHaveLength(1);
  });

  it('is not drawn on a side drawer', async () => {
    sheet({ side: 'end' });
    await frames(5);

    expect(document.querySelector('[data-part="resizer"]')).toBeNull();
  });

  it('is drawn on the filter builder sheet', async () => {
    render(<FilterBar defaultOpen fields={[{ key: 'a', kind: 'set', label: 'A', options: [] }]} />);
    await frames(5);

    expect(document.querySelector('[data-ui="drawer"] [data-part="grip"]')).not.toBeNull();
  });
});

describe('the close control of a bottom sheet', () => {
  function closable(props: Partial<DrawerProps> & { footer?: boolean } = {}) {
    const { footer = false, ...drawer } = props;
    render(
      <Drawer open side="bottom" size="content" {...drawer}>
        <DrawerPanel>
          <DrawerResizer />
          <DrawerHeader>
            <DrawerTitle>Choose</DrawerTitle>
            <DrawerClose />
          </DrawerHeader>
          <DrawerBody>
            <p style={{ blockSize: 200, margin: 0 }}>Body</p>
          </DrawerBody>
          {footer ? (
            <DrawerFooter>
              <button type="button">Cancel</button>
              <button type="button">Apply</button>
            </DrawerFooter>
          ) : null}
        </DrawerPanel>
      </Drawer>,
    );
  }

  it('stands in a footer, full width, and closes with dismiss', async () => {
    const onOpenChange = vi.fn();
    closable({ onOpenChange });
    await frames(45);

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

    expect(onOpenChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: 'dismiss' }),
    );
  });

  it('adds none to a footer of the consumer', async () => {
    closable({ footer: true });
    await frames(5);

    expect(document.querySelectorAll('[data-part="close"]')).toHaveLength(0);
    expect(document.querySelectorAll('[data-part="footer"]')).toHaveLength(1);
  });

  it('stays in the header of a side drawer', async () => {
    closable({ side: 'end' });
    await frames(5);

    expect(document.querySelector('[data-part="header"] [data-part="close"]')).not.toBeNull();
    expect(document.querySelector('[data-part="footer"]')).toBeNull();
  });
});

function contentWidth(element: HTMLElement) {
  const style = getComputedStyle(element);

  return element.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
}
