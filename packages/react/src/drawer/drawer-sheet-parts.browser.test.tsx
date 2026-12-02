import { render } from '@testing-library/react';
import { cdp, page } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { FilterBar } from '../filter-bar';
import { Section, SectionBody, SectionHeader, SectionHeading, SectionTitle } from '../section';
import {
  Drawer,
  DrawerBack,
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
    render(
      <FilterBar
        defaultOpen
        fields={[{ key: 'a', kind: 'set', label: 'A', options: [] }]}
        presentation="builder"
      />,
    );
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

/**
 * The sheet's header, grip and footer stay over what scrolls under them. A
 * sticky section header, at the sticky layer, was painted over the sheet's
 * header, at 1, once both stuck at the top of the panel's scroll.
 */
describe('the content of a bottom sheet', () => {
  it('scrolls under the sheet’s header, a sticky section header among it', async () => {
    render(
      <Drawer open side="bottom" size="full">
        <DrawerPanel>
          <DrawerHeader>
            <DrawerTitle>Sheet</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <Section sticky>
              <SectionHeader>
                <SectionTitle>
                  <SectionHeading>Orders</SectionHeading>
                </SectionTitle>
              </SectionHeader>
              <SectionBody>
                <div style={{ blockSize: 3000 }} />
              </SectionBody>
            </Section>
          </DrawerBody>
        </DrawerPanel>
      </Drawer>,
    );
    await frames(45);
    const header = document.querySelector<HTMLElement>('[data-ui="drawer"] [data-part="header"]')!;
    const scroller = document.querySelector<HTMLElement>('[data-ui="drawer"]')!;
    scroller.scrollTop = scroller.scrollHeight;
    await frames(10);

    /* A point on the sheet's header that the stuck section header covers too. */
    const box = header.getBoundingClientRect();
    const section = document.querySelector('[data-ui="section"] [data-part="header"]')!;
    const stuck = section.getBoundingClientRect();
    expect(stuck.bottom).toBeGreaterThan(box.top + 2);
    const hit = document.elementFromPoint(box.left + box.width / 2, box.top + 2);

    /* The sheet's own chrome there: its header, or the grip that stands over the header's top. */
    const resizer = document.querySelector('[data-ui="drawer"] [data-part="resizer"]')!;
    expect(section.contains(hit)).toBe(false);
    expect(header.contains(hit) || resizer.contains(hit)).toBe(true);
  });
});

describe('the way back of a sheet opened over another', () => {
  function Sheet({ back, onOpenChange }: { back: boolean } & Pick<DrawerProps, 'onOpenChange'>) {
    return (
      <Drawer defaultOpen onOpenChange={onOpenChange} side="bottom" size="content">
        <DrawerPanel>
          <DrawerHeader>
            {back && <DrawerBack />}
            <DrawerTitle>Payee</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>Rows</DrawerBody>
        </DrawerPanel>
      </Drawer>
    );
  }

  it('stands on the title’s line, centred on its capitals, and closes with back', async () => {
    const onOpenChange = vi.fn();
    const { unmount } = render(<Sheet back={false} />);
    await frames(30);
    const plain = document
      .querySelector('[data-ui="drawer"] [data-part="header"]')!
      .getBoundingClientRect().height;
    unmount();

    render(<Sheet back onOpenChange={onOpenChange} />);
    await frames(30);
    const header = document.querySelector('[data-ui="drawer"] [data-part="header"]')!;
    const back = header.querySelector('[data-part="back"]')!.getBoundingClientRect();
    const title = header.querySelector('[data-part="title"]')!.getBoundingClientRect();

    /* The title is trimmed to its capitals and padded back to one line: its box's middle is theirs. */
    expect(header.getBoundingClientRect().height).toBeCloseTo(plain, 1);
    expect(back.right).toBeLessThanOrEqual(title.left);
    expect(
      Math.abs((back.top + back.bottom) / 2 - (title.top + title.bottom) / 2),
    ).toBeLessThanOrEqual(0.5);

    document.querySelector<HTMLElement>('[data-ui="drawer"] [data-part="back"]')!.click();
    expect(onOpenChange).toHaveBeenCalledWith(false, expect.objectContaining({ reason: 'back' }));
  });
});

function contentWidth(element: HTMLElement) {
  const style = getComputedStyle(element);

  return element.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
}
