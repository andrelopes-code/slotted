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
  function closable(
    props: Partial<DrawerProps> & { align?: 'start' | 'center'; footer?: boolean } = {},
  ) {
    const { align = 'start', footer = false, ...drawer } = props;
    render(
      <Drawer open side="bottom" size="content" {...drawer}>
        <DrawerPanel>
          <DrawerResizer />
          <DrawerHeader align={align}>
            <DrawerClose />
            <DrawerTitle>Choose</DrawerTitle>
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

  /* The bar a phone app draws over its content: the close before the title, which stands centred. */
  it('stands before a centred title when the header is centred, in a bottom sheet too', async () => {
    closable({ align: 'center' });
    await frames(45);
    const header = document.querySelector<HTMLElement>('[data-part="header"]')!;
    const close = header.querySelector<HTMLElement>('[data-part="close"]')!;
    const title = header.querySelector<HTMLElement>('[data-part="title"]')!;
    const centre = (box: DOMRect) => box.left + box.width / 2;

    expect(header.dataset['align']).toBe('center');
    /* The suite's screen is a touch screen: a finger's target, as every control there. */
    expect(close.getBoundingClientRect().height).toBeGreaterThanOrEqual(44);
    expect(close.getBoundingClientRect().right).toBeLessThanOrEqual(
      title.getBoundingClientRect().left,
    );
    expect(
      Math.abs(centre(title.getBoundingClientRect()) - centre(header.getBoundingClientRect())),
    ).toBeLessThanOrEqual(1);
    expect(getComputedStyle(title).textAlign).toBe('center');
    /* The close it holds is the way out: no second one in an automatic footer. */
    const automatic = document.querySelector<HTMLElement>('[data-part="footer"][data-automatic]');
    expect(automatic === null || getComputedStyle(automatic).display === 'none').toBe(true);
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

/**
 * The dim under scrimFrom follows the sheet: none up to the highest stop under
 * scrimFrom and whole at it, growing with the position between them. Toggled at
 * the crossing, it blinked a dim already whole, and raced the dim of a travel.
 */
describe('the dim of a sheet with scrimFrom', () => {
  it('grows with the position from the stop under scrimFrom to scrimFrom', async () => {
    render(
      <Drawer
        defaultExtent={0.25}
        modal={false}
        open
        scrimFrom={0.6}
        side="bottom"
        snapPoints={[0.25, 0.6, 1]}
      >
        <DrawerPanel>
          <DrawerResizer />
          <DrawerHeader>
            <DrawerTitle>Places</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <p style={{ blockSize: 1200, margin: 0 }}>Places</p>
          </DrawerBody>
        </DrawerPanel>
      </Drawer>,
    );
    await frames(45);
    const layer = document.querySelector<HTMLElement>('[data-ui="drawer"][data-sheet]')!;
    const backdrop = layer.querySelector<HTMLElement>(':scope > [data-part="backdrop"]')!;
    const dim = () => Number(getComputedStyle(backdrop, '::before').opacity);
    const at = async (fraction: number) => {
      layer.style.scrollSnapType = 'none';
      layer.scrollTop = Math.round(fraction * layer.clientHeight);
      await frames(4);
    };

    expect(dim()).toBeCloseTo(0, 1);

    await at(0.425);

    expect(dim()).toBeGreaterThan(0.35);
    expect(dim()).toBeLessThan(0.65);

    await at(0.6);

    expect(dim()).toBeCloseTo(1, 1);
  });
});
