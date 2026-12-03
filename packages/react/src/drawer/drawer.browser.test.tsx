import { render } from '@testing-library/react';
import { useState } from 'react';
import { cdp, page } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { IconButton } from '../button';
import {
  MessageScroller,
  MessageScrollerContent,
  MessageScrollerItem,
  MessageScrollerViewport,
} from '../message-scroller';
import {
  Drawer,
  DrawerActions,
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

async function touch(type: 'touchStart' | 'touchMove' | 'touchEnd', x: number, y: number) {
  const frameBox = window.frameElement?.getBoundingClientRect();
  await cdp().send('Input.dispatchTouchEvent', {
    type,
    touchPoints:
      type === 'touchEnd' ? [] : [{ x: (frameBox?.left ?? 0) + x, y: (frameBox?.top ?? 0) + y }],
  });
}

async function mouse(type: 'mousePressed' | 'mouseMoved' | 'mouseReleased', x: number, y: number) {
  const frameBox = window.frameElement?.getBoundingClientRect();
  await cdp().send('Input.dispatchMouseEvent', {
    button: 'left',
    buttons: type === 'mouseReleased' ? 0 : 1,
    clickCount: 1,
    type,
    x: (frameBox?.left ?? 0) + x,
    y: (frameBox?.top ?? 0) + y,
  });
}

/**
 * Dragging a bottom sheet by its body rendered the drawer on every move, and
 * each render measured the layer to turn the hand's position into a length: a
 * render of the drawer's consumers and a forced layout per move. The hand's
 * position is written on the layer as it moves, and the extent is requested
 * once, on release.
 */
describe('a bottom sheet dragged by its body', () => {
  it('renders nothing and reads no layout while the hand moves', async () => {
    let renders = 0;
    function Row({ label }: { label: string }) {
      renders += 1;
      return <li>{label}</li>;
    }
    render(
      <Drawer defaultOpen side="bottom">
        <DrawerPanel>
          <DrawerHeader>
            <DrawerTitle>Filters</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <ul>
              {Array.from({ length: 10 }, (_, index) => (
                <Row key={index} label={`Row ${String(index + 1)}`} />
              ))}
            </ul>
          </DrawerBody>
        </DrawerPanel>
      </Drawer>,
    );
    for (let index = 0; index < 10; index += 1) await frame();
    const title = document.querySelector('[data-ui="drawer"] [data-part="header"]') as HTMLElement;
    const box = title.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;

    /* Past the slop, so the drag has begun: its start renders once. */
    await touch('touchStart', x, y);
    await touch('touchMove', x, y + 20);
    for (let index = 0; index < 3; index += 1) await frame();
    renders = 0;
    const reads = vi.spyOn(Element.prototype, 'getBoundingClientRect');
    for (let step = 1; step <= 30; step += 1) {
      await touch('touchMove', x, y + 20 + step * 2);
      await frame();
    }
    const read = reads.mock.calls.length;
    reads.mockRestore();
    await touch('touchEnd', x, y + 80);

    expect(renders).toBe(0);
    expect(read).toBe(0);
  });
});

/**
 * A bottom sheet dragged to the top of the screen is the screen: its top
 * corners square and its header clears the safe area. It kept the radius of a
 * sheet lying over the page.
 */
describe('a bottom sheet at its last stop', () => {
  it('is expanded, with square top corners', async () => {
    render(
      <Drawer defaultOpen side="bottom" snapPoints={[0.5, 1]}>
        <DrawerPanel>
          <DrawerHeader>
            <DrawerTitle>Filters</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>Body</DrawerBody>
        </DrawerPanel>
      </Drawer>,
    );
    /* The opening is the platform's smooth scroll, a little under half a second. */
    for (let index = 0; index < 45; index += 1) await frame();
    const root = document.querySelector('[data-ui="drawer"]') as HTMLElement;
    const panel = root.querySelector('[data-part="panel"]') as HTMLElement;
    const header = root.querySelector('[data-part="header"]') as HTMLElement;
    const box = header.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;

    await touch('touchStart', x, y);
    for (let step = 1; step <= 20; step += 1) {
      await touch('touchMove', x, y - step * 30);
      await frame();
    }
    await touch('touchEnd', x, y - 600);
    for (let index = 0; index < 60; index += 1) await frame();

    expect(root.hasAttribute('data-expanded')).toBe(true);
    expect(getComputedStyle(panel).borderTopLeftRadius).toBe('0px');
  });
});

/**
 * A link inside a sheet closes it and navigates in one turn. A router keeps
 * the state it finds when it pushes, so the sheet's history token survives the
 * push, and the sheet's own step back — taken once it has left — undid the
 * navigation. A router that pushes from a microtask pushes after the sheet
 * closed, and the step back queued at the close undid that one too. The
 * destination stays, on the history entry where `CloseWatcher` is missing and
 * on the close watcher where Chromium has one.
 */
describe.each([
  ['a history entry', true],
  ['a close watcher', false],
])('a bottom sheet holding %s, closed for a navigation', (_, withoutWatcher) => {
  beforeEach(() => {
    if (withoutWatcher) vi.stubGlobal('CloseWatcher', undefined);
  });
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each([
    [
      'in the same turn, keeping the state',
      (url: string) => history.pushState({ ...history.state, key: 'b' }, '', url),
    ],
    [
      'from a microtask, with its own state',
      (url: string) => queueMicrotask(() => history.pushState({ key: 'b' }, '', url)),
    ],
  ])('keeps the destination a router pushed %s', async (_, navigate) => {
    const start = location.search;
    function Host() {
      const [open, setOpen] = useState(true);
      return (
        <Drawer onOpenChange={setOpen} open={open} side="bottom">
          <DrawerPanel>
            <DrawerHeader>
              <DrawerTitle>Filters</DrawerTitle>
            </DrawerHeader>
            <DrawerBody>
              <a
                href="?route=b"
                onClick={(event) => {
                  event.preventDefault();
                  setOpen(false);
                  navigate('?route=b');
                }}
              >
                Go to b
              </a>
            </DrawerBody>
          </DrawerPanel>
        </Drawer>
      );
    }
    render(<Host />);
    for (let index = 0; index < 10; index += 1) await frame();
    const length = history.length;

    (document.querySelector('a[href="?route=b"]') as HTMLElement).click();
    await new Promise((resolve) => setTimeout(resolve, 600));

    expect(location.search).toBe('?route=b');
    expect(history.length).toBeLessThanOrEqual(length + 1);
    history.replaceState(null, '', location.pathname + start);
  });
});

/**
 * A bottom sheet is laid out once for a drag and moved by `translate` alone;
 * a fling leaves from where the hand let go, at the hand's speed, in one
 * motion: the panel's position never goes back, and it ends out of sight.
 */
/**
 * The sheet on the platform's scroll (docs/history/designs/
 * 2026-10-23-drawer-sheet-native-scroll-design.md §3): the finger, the fling
 * and the landing are the compositor's, the family reads where they end.
 */
describe('a bottom sheet on the platform scroll', () => {
  /* The theme's motion tokens, which the test document does not load: the
     layer is kept for as long as they say the scroll takes. */
  beforeEach(() => {
    document.documentElement.style.setProperty('--slotted-duration-short', '120ms');
    document.documentElement.style.setProperty('--slotted-duration-medium', '200ms');
    document.documentElement.style.setProperty('--slotted-duration-long', '320ms');
  });
  afterEach(() => {
    document.documentElement.removeAttribute('style');
  });

  const rows = Array.from({ length: 40 }, (_, index) => (
    <p key={index} style={{ blockSize: 48, margin: 0 }}>
      Row {index + 1}
    </p>
  ));

  async function open({ onOpenChange: alsoOnOpenChange, ...props }: Partial<DrawerProps> = {}) {
    const onOpenChange = vi.fn();
    const onExtentChange = vi.fn();
    render(
      <Drawer
        defaultOpen
        onExtentChange={onExtentChange}
        onOpenChange={(next, request) => {
          onOpenChange(next, request);
          alsoOnOpenChange?.(next, request);
        }}
        side="bottom"
        {...props}
      >
        <DrawerPanel>
          <DrawerHeader>
            <DrawerTitle>Transactions</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>{props.children ?? rows}</DrawerBody>
        </DrawerPanel>
      </Drawer>,
    );
    for (let index = 0; index < 45; index += 1) await frame();
    const layer = document.querySelector('[data-ui="drawer"]') as HTMLElement;
    const panel = layer.querySelector('[data-part="panel"]') as HTMLElement;
    const header = layer.querySelector('[data-part="header"]') as HTMLElement;
    const box = header.getBoundingClientRect();
    return {
      header: { x: box.left + box.width / 2, y: box.top + box.height / 2 },
      layer,
      onExtentChange,
      onOpenChange,
      panel,
    };
  }

  /** The visible height of the panel, whatever the layer's own coordinates are. */
  const shown = (layer: HTMLElement, panel: HTMLElement) =>
    Math.round(layer.getBoundingClientRect().bottom - panel.getBoundingClientRect().top);

  async function drag(from: { x: number; y: number }, by: number, steps: number) {
    await touch('touchStart', from.x, from.y);
    for (let step = 1; step <= steps; step += 1) {
      await touch('touchMove', from.x, from.y + (by * step) / steps);
      await frame();
    }
    await touch('touchEnd', from.x, from.y + by);
  }

  async function trace(layer: HTMLElement, panel: HTMLElement, frames = 60) {
    const tops: number[] = [];
    for (let index = 0; index < frames; index += 1) {
      await frame();
      if (!panel.isConnected) break;
      tops.push(Math.round(panel.getBoundingClientRect().top));
    }
    return tops;
  }

  it('closes on a fling down, and the panel never comes back up on its way out', async () => {
    const { header, layer, onOpenChange, panel } = await open({
      snapPoints: [0.4, 1],
      defaultExtent: 0.4,
    });
    await drag(header, 300, 5);
    const tops = await trace(layer, panel);
    for (let index = 1; index < tops.length; index += 1) {
      expect(tops[index]!).toBeGreaterThanOrEqual(tops[index - 1]! - 0.5);
    }
    expect(onOpenChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: 'pointer' }),
    );
  });

  /* The platform snapped to the open stop at the lift, on the compositor, and added the rest of
     that snap to the close: the panel rose on its way out, and left again. */
  it('closes on a fling down that ends nearer the open stop, and never comes back up', async () => {
    const { header, layer, onOpenChange, panel } = await open({
      snapPoints: [0.4],
      defaultExtent: 0.4,
    });
    const travel = shown(layer, panel);

    await drag(header, Math.round(travel * 0.45), 6);
    const tops = await trace(layer, panel);

    for (let index = 1; index < tops.length; index += 1) {
      expect(tops[index]!).toBeGreaterThanOrEqual(tops[index - 1]! - 0.5);
    }
    expect(onOpenChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: 'pointer' }),
    );
  });

  it('leaves by a travel when a mouse lets the grabber go toward the close', async () => {
    const { layer, onOpenChange, panel } = await open({
      children: 'Short',
      snapPoints: [0.4],
      defaultExtent: 0.4,
    });
    const grip = (
      layer.querySelector('[data-part="resizer"]') as HTMLElement
    ).getBoundingClientRect();
    const x = grip.left + grip.width / 2;
    const y = grip.top + grip.height / 2;
    const by = Math.round(shown(layer, panel) * 0.9);

    await mouse('mousePressed', x, y);
    for (let step = 1; step <= 4; step += 1) {
      await mouse('mouseMoved', x, y + (by * step) / 4);
      await frame();
    }
    await mouse('mouseReleased', x, y + by);
    const tops = await trace(layer, panel);

    expect(new Set(tops).size).toBeGreaterThan(3);
    for (let index = 1; index < tops.length; index += 1) {
      expect(tops[index]!).toBeGreaterThanOrEqual(tops[index - 1]! - 0.5);
    }
    expect(onOpenChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: 'pointer' }),
    );
  });

  /* The floor is the scroll's own edge: under the hand too, not only once it lets go. */
  it('takes a sheet that cannot be dismissed no lower than its lowest stop, under the hand or after', async () => {
    const { header, layer, onOpenChange, panel } = await open({
      dismissible: false,
      snapPoints: [0.25, 0.6],
      defaultExtent: 0.25,
    });
    const lowest = shown(layer, panel);
    let least = lowest;
    let sampling = true;
    const sample = () => {
      if (!sampling) return;
      least = Math.min(least, shown(layer, panel));
      requestAnimationFrame(sample);
    };
    requestAnimationFrame(sample);

    await drag(header, Math.round(lowest * 0.9), 6);
    await trace(layer, panel, 60);
    sampling = false;

    expect(least).toBeGreaterThanOrEqual(lowest - 2);
    expect(onOpenChange).not.toHaveBeenCalled();
    expect(Math.abs(shown(layer, panel) - lowest)).toBeLessThanOrEqual(2);
    expect(layer.querySelector('[data-part="close"]')).toBeNull();
  });

  it('lands a slow drag on the nearest stop and asks for it', async () => {
    const { header, layer, onExtentChange, panel } = await open({
      snapPoints: [0.4, 0.8],
      defaultExtent: 0.4,
    });
    const span = layer.clientHeight;
    /* Up by a third of the layer, slowly: nearer to 0.8 than to 0.4. */
    await drag(header, -Math.round(span * 0.3), 30);
    await trace(layer, panel, 45);
    expect(Math.abs(shown(layer, panel) - span * 0.8)).toBeLessThanOrEqual(2);
    expect(onExtentChange).toHaveBeenLastCalledWith(
      0.8,
      expect.objectContaining({ reason: 'pointer' }),
    );
  });

  it('goes on into the content in the same gesture, and stays where it is let go', async () => {
    const { header, layer, panel } = await open({ snapPoints: [0.4, 1], defaultExtent: 0.4 });
    const span = layer.clientHeight;
    await drag(header, -Math.round(span * 0.9), 40);
    await trace(layer, panel, 45);
    /* The panel's top went past the top of the screen: the content scrolled under the header. */
    expect(panel.getBoundingClientRect().top).toBeLessThan(-span * 0.2);
    expect(layer.hasAttribute('data-sheet-content')).toBe(true);
  });

  it('stops a fling out of the content at the top of the content, and stays open', async () => {
    const { header, layer, onOpenChange, panel } = await open({
      snapPoints: [0.4, 1],
      defaultExtent: 0.4,
    });
    const span = layer.clientHeight;
    await drag(header, -Math.round(span * 0.9), 40);
    await trace(layer, panel, 45);
    /* A fling down from inside the content, the hand lifting before the top. */
    const body = layer.querySelector('[data-part="body"]') as HTMLElement;
    const at = body.getBoundingClientRect();
    /* The content is 0.3 of the layer past its top; the hand travels 0.2 and lets the fling carry on. */
    await drag({ x: at.left + at.width / 2, y: span * 0.2 }, Math.round(span * 0.2), 2);
    /* However hard the fling, the panel's top never comes below the top of the
       screen: the content stops at its own top, and the sheet stays where it is. */
    const tops = await trace(layer, panel, 90);
    expect(Math.max(...tops)).toBeLessThanOrEqual(0.5);
    expect(onOpenChange).not.toHaveBeenCalled();
  });

  it('closes on a press outside along the same scroll, over many frames', async () => {
    /* A long exit, so a busy machine's dropped frames still leave a dozen positions; the afterEach
       takes the property back. */
    document.documentElement.style.setProperty('--slotted-sheet-exit-duration', '1200ms');
    const { layer, onOpenChange, panel } = await open({
      children: 'Short',
      snapPoints: [0.4],
      defaultExtent: 0.4,
    });
    const backdrop = layer.querySelector('[data-part="backdrop"]') as HTMLElement;
    backdrop.click();
    const tops = await trace(layer, panel, 240);
    expect(onOpenChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: 'outsidePress' }),
    );
    /* A slide of one or two frames read as a cut; the scroll takes a dozen or more. */
    expect(new Set(tops).size).toBeGreaterThan(10);
    for (let index = 1; index < tops.length; index += 1) {
      expect(tops[index]!).toBeGreaterThanOrEqual(tops[index - 1]! - 0.5);
    }
  });

  /** Frames until `ms` have passed since `start`. */
  async function until(start: number, ms: number) {
    while (performance.now() - start < ms) await frame();
  }

  /* The scroll lands on the stop in the travel's first frame, and the scrim's dim layer is driven by it. */
  it('dims the scrim along a close by a press outside', async () => {
    document.documentElement.style.setProperty('--slotted-sheet-exit-duration', '400ms');
    const { layer } = await open({ children: 'Short', snapPoints: [0.4], defaultExtent: 0.4 });
    const backdrop = layer.querySelector('[data-part="backdrop"]') as HTMLElement;
    const dim = () => Number(getComputedStyle(backdrop, '::before').opacity);
    expect(dim()).toBe(1);

    const start = performance.now();
    backdrop.click();
    await until(start, 200);

    expect(dim()).toBeGreaterThan(0);
    expect(dim()).toBeLessThan(1);
  });

  it('scales the filter of the scrim with the travel of a dragged sheet', async () => {
    document.documentElement.style.setProperty(
      '--slotted-sheet-scrim-backdrop-filter',
      'blur(6px)',
    );
    const { header, layer, panel } = await open({ snapPoints: [0.4, 1], defaultExtent: 0.4 });
    const backdrop = layer.querySelector('[data-part="backdrop"]') as HTMLElement;
    const radius = () =>
      Number(/blur\(([\d.]+)px\)/.exec(getComputedStyle(backdrop).backdropFilter)?.[1] ?? 0);
    const travel = shown(layer, panel);
    expect(radius()).toBe(6);

    await touch('touchStart', header.x, header.y);
    for (let step = 1; step <= 10; step += 1) {
      await touch('touchMove', header.x, header.y + (travel / 2) * (step / 10));
      await frame();
    }
    await frame();
    expect(radius()).toBeGreaterThan(0);
    expect(radius()).toBeLessThan(6);

    layer.style.scrollSnapType = 'none';
    layer.scrollTop = 0;
    await frame();
    await frame();
    expect(radius()).toBe(0);
    await touch('touchEnd', header.x, header.y + travel / 2);
  });

  /* A transform takes no part in sticky positioning: with the scroll at 0 the footer stuck to the panel's top. */
  it('keeps the footer in its place in the panel along a close', async () => {
    document.documentElement.style.setProperty('--slotted-sheet-exit-duration', '400ms');
    render(
      <Drawer defaultOpen side="bottom" size="full" snapPoints={[0.85]}>
        <DrawerPanel>
          <DrawerResizer />
          <DrawerHeader>
            <DrawerTitle>Title</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>Body</DrawerBody>
          <DrawerFooter>
            <DrawerClose>Done</DrawerClose>
          </DrawerFooter>
        </DrawerPanel>
      </Drawer>,
    );
    for (let index = 0; index < 45; index += 1) await frame();
    const layer = document.querySelector('[data-ui="drawer"]') as HTMLElement;
    const panel = layer.querySelector('[data-part="panel"]') as HTMLElement;
    const footer = layer.querySelector('[data-part="footer"]') as HTMLElement;
    const offset = () => footer.getBoundingClientRect().top - panel.getBoundingClientRect().top;
    const atRest = offset();
    expect(atRest).toBeGreaterThan(100);

    const start = performance.now();
    (layer.querySelector('[data-part="close"]') as HTMLElement).click();
    await until(start, 200);

    expect(panel.getBoundingClientRect().top).toBeGreaterThan(layer.getBoundingClientRect().top);
    expect(Math.abs(offset() - atRest)).toBeLessThanOrEqual(1);
  });

  it('travels in --slotted-sheet-slide-duration and --slotted-sheet-exit-duration', async () => {
    document.documentElement.style.setProperty('--slotted-sheet-slide-duration', '100ms');
    document.documentElement.style.setProperty('--slotted-sheet-exit-duration', '100ms');
    /* The fallbacks twenty times longer: a travel of a second at most read the tokens, however far
       apart a busy machine spaces the frames that time it. */
    document.documentElement.style.setProperty('--slotted-duration-medium', '2000ms');
    document.documentElement.style.setProperty('--slotted-duration-long', '2000ms');
    /** Frames from the panel's first move to its arrival, timed. */
    const travel = async (panel: HTMLElement) => {
      const samples: { at: number; top: number }[] = [];
      for (let index = 0; index < 90; index += 1) {
        await frame();
        if (!panel.isConnected) break;
        samples.push({ at: performance.now(), top: Math.round(panel.getBoundingClientRect().top) });
      }
      const last = samples.at(-1)!.top;
      const start = samples.findIndex(
        (sample, index) => index > 0 && sample.top !== samples[0]!.top,
      );
      const end = samples.findIndex((sample) => sample.top === last);
      return { duration: samples[end]!.at - samples[Math.max(0, start - 1)]!.at, moved: start > 0 };
    };
    function Sheet() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <button onClick={() => setOpen((value) => !value)} type="button">
            Toggle
          </button>
          <Drawer
            defaultExtent={0.8}
            onOpenChange={setOpen}
            open={open}
            side="bottom"
            snapPoints={[0.8]}
          >
            <DrawerPanel>
              <DrawerHeader>
                <DrawerTitle>Transactions</DrawerTitle>
              </DrawerHeader>
              <DrawerBody>{rows}</DrawerBody>
            </DrawerPanel>
          </Drawer>
        </>
      );
    }
    render(<Sheet />);
    (document.querySelector('button') as HTMLElement).click();
    let panel: HTMLElement | null = null;
    while (panel === null) {
      await frame();
      panel = document.querySelector<HTMLElement>('[data-ui="drawer"] [data-part="panel"]');
    }
    const opening = await travel(panel);
    expect(opening.moved).toBe(true);
    expect(opening.duration).toBeLessThanOrEqual(1000);

    (document.querySelector('[data-ui="drawer"] [data-part="backdrop"]') as HTMLElement).click();
    const closing = await travel(panel);
    expect(closing.moved).toBe(true);
    expect(closing.duration).toBeLessThanOrEqual(1000);
  });

  /**
   * #260: the landing of a finger released past the threshold was the
   * browser's snap curve. Times are the document timeline's, which the travel
   * runs on; a headless browser lets it lag the wall clock between frames.
   */
  it('leaves on a finger release past the threshold in the exit tokens', async () => {
    const easing = 'cubic-bezier(0.3, 0, 0.8, 0.15)';
    document.documentElement.style.setProperty('--slotted-sheet-exit-duration', '260ms');
    document.documentElement.style.setProperty('--slotted-sheet-exit-easing', easing);
    let closedAt = 0;
    const { header, layer, onOpenChange, panel } = await open({
      children: 'Short',
      onOpenChangeComplete: (next) => {
        if (!next) closedAt = Number(document.timeline.currentTime);
      },
    });
    const travel = shown(layer, panel);

    await touch('touchStart', header.x, header.y);
    for (let step = 1; step <= 20; step += 1) {
      await touch('touchMove', header.x, header.y + (travel * 0.6 * step) / 20);
      await frame();
    }
    /* The hand holds still before lifting: no fling, the position alone decides. */
    for (let index = 0; index < 6; index += 1) await frame();
    await touch('touchEnd', header.x, header.y + travel * 0.6);
    const [slide] = panel.getAnimations();
    const lifted = performance.now();
    while (closedAt === 0 && performance.now() - lifted < 2000) await frame();

    expect(onOpenChange).toHaveBeenCalledWith(
      false,
      expect.objectContaining({ reason: 'pointer' }),
    );
    expect(slide?.effect?.getComputedTiming()).toMatchObject({ duration: 260, easing });
    expect(Math.abs(closedAt - Number(slide?.startTime) - 260)).toBeLessThanOrEqual(1000 / 60);
  });

  it('closes on the same fling with a busy main thread', async () => {
    await cdp().send('Emulation.setCPUThrottlingRate', { rate: 6 });
    try {
      const busy = () => {
        const until = performance.now() + 40;
        while (performance.now() < until) {
          /* an application rendering as the sheet closes */
        }
      };
      const { header, layer, onOpenChange } = await open({
        defaultExtent: 0.4,
        onOpenChange: busy,
        snapPoints: [0.4, 1],
      });
      /* Slower frames: the opening is given time to arrive before the hand. */
      for (let index = 0; index < 45; index += 1) await frame();
      await drag(header, Math.round(layer.clientHeight * 0.35), 5);
      for (let index = 0; index < 90; index += 1) await frame();
      expect(onOpenChange).toHaveBeenCalledWith(
        false,
        expect.objectContaining({ reason: 'pointer' }),
      );
    } finally {
      await cdp().send('Emulation.setCPUThrottlingRate', { rate: 1 });
    }
  });
});

/**
 * A side panel carries one or two actions beside its title. The header had a
 * column for the words and one for the close button, so a third child wrapped
 * to a second row.
 */
describe('a drawer header with actions', () => {
  it('lays the title, the actions and the close button on one row', async () => {
    render(
      <Drawer defaultOpen side="end">
        <DrawerPanel>
          <DrawerHeader>
            <DrawerTitle>Assistant</DrawerTitle>
            <DrawerActions>
              <IconButton aria-label="History">H</IconButton>
              <IconButton aria-label="New">N</IconButton>
            </DrawerActions>
            <DrawerClose />
          </DrawerHeader>
          <DrawerBody>Body</DrawerBody>
        </DrawerPanel>
      </Drawer>,
    );
    for (let index = 0; index < 10; index += 1) await frame();
    const header = document.querySelector('[data-ui="drawer"] [data-part="header"]') as HTMLElement;
    const boxes = [
      header.querySelector('[data-part="title"]'),
      ...header.querySelectorAll('[data-part="actions"] > button'),
      header.querySelector('[data-part="close"]'),
    ].map((element) => (element as HTMLElement).getBoundingClientRect());
    const centers = boxes.map((box) => box.top + box.height / 2);

    expect(boxes).toHaveLength(4);
    for (const center of centers) expect(center).toBeCloseTo(centers[0] ?? 0, 0);
  });

  /*
   * The commands beside the title are one set: an icon button the consumer
   * leaves at its default stood 34 pixels square, a small one 30, beside a
   * 24-pixel close, and both rode the top of the title's line rather than its
   * center.
   */
  it('draws an icon button in the actions at the close button’s box, on its center', async () => {
    render(
      <Drawer defaultOpen side="end">
        <DrawerPanel>
          <DrawerHeader>
            <DrawerTitle>Appearance</DrawerTitle>
            <DrawerActions>
              <IconButton aria-label="Shuffle">S</IconButton>
              <IconButton aria-label="Copy" variant="ghost">
                C
              </IconButton>
            </DrawerActions>
            <DrawerClose />
          </DrawerHeader>
          <DrawerBody>Body</DrawerBody>
        </DrawerPanel>
      </Drawer>,
    );
    for (let index = 0; index < 10; index += 1) await frame();
    const header = document.querySelector('[data-ui="drawer"] [data-part="header"]') as HTMLElement;
    const close = (
      header.querySelector('[data-part="close"]') as HTMLElement
    ).getBoundingClientRect();
    const actions = [...header.querySelectorAll('[data-part="actions"] > button')].map((button) =>
      button.getBoundingClientRect(),
    );

    expect(actions).toHaveLength(2);
    for (const box of actions) {
      expect(box.height).toBeCloseTo(close.height, 0);
      expect(box.width).toBeCloseTo(close.width, 0);
      expect(box.top + box.height / 2).toBeCloseTo(close.top + close.height / 2, 0);
    }
  });

  it('keeps the size a button in the actions states, centered on the title’s line', async () => {
    render(
      <>
        <IconButton aria-label="Reference" data-reference="" size="lg">
          S
        </IconButton>
        <Drawer defaultOpen side="end">
          <DrawerPanel>
            <DrawerHeader>
              <DrawerTitle>Appearance</DrawerTitle>
              <DrawerActions>
                <IconButton aria-label="Shuffle" size="lg">
                  S
                </IconButton>
              </DrawerActions>
              <DrawerClose />
            </DrawerHeader>
            <DrawerBody>Body</DrawerBody>
          </DrawerPanel>
        </Drawer>
      </>,
    );
    for (let index = 0; index < 10; index += 1) await frame();
    const header = document.querySelector('[data-ui="drawer"] [data-part="header"]') as HTMLElement;
    const close = (
      header.querySelector('[data-part="close"]') as HTMLElement
    ).getBoundingClientRect();
    const button = (
      header.querySelector('[data-part="actions"] > button') as HTMLElement
    ).getBoundingClientRect();

    /* The size it states, measured on the same button outside the drawer. */
    const reference = document.querySelector('[data-reference]')!.getBoundingClientRect();

    expect(button.height).toBeCloseTo(reference.height, 0);
    expect(button.top + button.height / 2).toBeCloseTo(close.top + close.height / 2, 0);
  });

  /* An empty `auto` track keeps its gutter: the close column left one gap at the end. */
  it('ends the actions at the inset the title starts at when the header has no close', async () => {
    render(
      <Drawer defaultOpen side="bottom">
        <DrawerPanel>
          <DrawerHeader>
            <DrawerTitle>Title</DrawerTitle>
            <DrawerActions>
              <IconButton aria-label="Close">X</IconButton>
            </DrawerActions>
          </DrawerHeader>
          <DrawerBody>Body</DrawerBody>
        </DrawerPanel>
      </Drawer>,
    );
    for (let index = 0; index < 10; index += 1) await frame();
    const panel = document.querySelector('[data-ui="drawer"] [data-part="panel"]') as HTMLElement;
    const box = (part: string) =>
      (panel.querySelector(`[data-part="${part}"]`) as HTMLElement).getBoundingClientRect();

    expect(panel.getBoundingClientRect().right - box('actions').right).toBeCloseTo(
      box('title').left - panel.getBoundingClientRect().left,
      0,
    );
  });

  it('gives a lone title the header’s full content width', async () => {
    render(
      <Drawer defaultOpen side="end">
        <DrawerPanel>
          <DrawerHeader>
            <DrawerTitle>Title</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>Body</DrawerBody>
        </DrawerPanel>
      </Drawer>,
    );
    for (let index = 0; index < 10; index += 1) await frame();
    const header = document.querySelector('[data-ui="drawer"] [data-part="header"]') as HTMLElement;
    const title = header.querySelector('[data-part="title"]') as HTMLElement;
    const contentRight =
      header.getBoundingClientRect().right - parseFloat(getComputedStyle(header).paddingRight);

    expect(title.getBoundingClientRect().right).toBeCloseTo(contentRight, 0);
  });
});

/**
 * `size="full"` on a bottom sheet is the screen. The panel was as tall as its
 * content, so a short body left the footer in the middle of the screen.
 */
describe('a full bottom sheet with a short body', () => {
  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it('rests its footer on the bottom of the viewport', async () => {
    await page.viewport(390, 844);
    render(
      <Drawer defaultOpen side="bottom" size="full">
        <DrawerPanel>
          <DrawerHeader>
            <DrawerTitle>Filters</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>One paragraph.</DrawerBody>
          <DrawerFooter>Apply</DrawerFooter>
        </DrawerPanel>
      </Drawer>,
    );
    for (let index = 0; index < 45; index += 1) await frame();
    const footer = document.querySelector('[data-ui="drawer"] [data-part="footer"]') as HTMLElement;

    expect(Math.round(footer.getBoundingClientRect().bottom)).toBe(window.innerHeight);
  });
});

/**
 * A content-sized sheet whose content grew kept the grown height after the
 * content shrank: the scroll the sheet wrote to keep its place on the growth
 * was read as a release of the reader's drag, and set an extent.
 */
describe('a content-sized bottom sheet whose content changes', () => {
  beforeEach(async () => {
    await page.viewport(412, 839);
  });
  afterEach(async () => {
    await page.viewport(412, 915);
  });

  function Sheet({
    transition = 'none',
    ...props
  }: Partial<DrawerProps> & { transition?: string }) {
    const [grown, setGrown] = useState(false);
    return (
      <Drawer defaultOpen side="bottom" size="content" {...props}>
        <DrawerPanel>
          <DrawerHeader>
            <DrawerTitle>Filters</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <button onClick={() => setGrown((value) => !value)} type="button">
              Add a group
            </button>
            <div style={{ blockSize: grown ? 300 : 0, transition }} />
          </DrawerBody>
          <DrawerFooter>Apply</DrawerFooter>
        </DrawerPanel>
      </Drawer>
    );
  }

  const parts = () => {
    const layer = document.querySelector('[data-ui="drawer"]') as HTMLElement;
    return {
      footer: layer.querySelector('[data-part="footer"]') as HTMLElement,
      layer,
      panel: layer.querySelector('[data-part="panel"]') as HTMLElement,
      toggle: layer.querySelector('[data-part="body"] button') as HTMLButtonElement,
    };
  };

  const shown = () => {
    const { layer, panel } = parts();
    return layer.getBoundingClientRect().bottom - panel.getBoundingClientRect().top;
  };

  async function settle() {
    for (let index = 0; index < 45; index += 1) await frame();
  }

  /** A finger lifted from the sheet before the press: a touch on the layer is not a move of it. */
  async function tap(element: HTMLElement) {
    const title = parts().layer.querySelector('[data-part="title"]')!.getBoundingClientRect();
    await touch('touchStart', title.left + 4, title.top + title.height / 2);
    await touch('touchEnd', title.left + 4, title.top + title.height / 2);
    element.click();
  }

  it.each([
    ['at once', 'none'],
    ['over frames, as a disclosure opens', 'block-size 300ms linear'],
  ])(
    'follows content that changes %s, with the footer on the bottom edge',
    async (_, transition) => {
      const onExtentChange = vi.fn();
      render(<Sheet onExtentChange={onExtentChange} transition={transition} />);
      await settle();
      const opened = shown();

      await tap(parts().toggle);
      await settle();
      expect(shown()).toBeGreaterThan(opened + 290);
      expect(Math.round(parts().footer.getBoundingClientRect().bottom)).toBe(window.innerHeight);

      await tap(parts().toggle);
      await settle();
      const { footer, layer, panel } = parts();

      expect(Math.abs(shown() - opened)).toBeLessThanOrEqual(1);
      expect(Math.abs(panel.getBoundingClientRect().height - opened)).toBeLessThanOrEqual(1);
      expect(layer.style.getPropertyValue('--slotted-drawer-extent')).toBe('');
      expect(panel.style.getPropertyValue('--slotted-drawer-extent')).toBe('');
      expect(Math.round(footer.getBoundingClientRect().bottom)).toBe(window.innerHeight);
      expect(onExtentChange).not.toHaveBeenCalled();
    },
  );

  it('keeps the stop the reader dragged it to', async () => {
    const onExtentChange = vi.fn();
    render(<Sheet onExtentChange={onExtentChange} snapPoints={[0.85]} />);
    await settle();
    const header = parts().layer.querySelector('[data-part="header"]')!.getBoundingClientRect();
    const x = header.left + header.width / 2;
    const y = header.top + header.height / 2;
    const by = -Math.round(window.innerHeight * 0.85 - shown());
    await touch('touchStart', x, y);
    for (let step = 1; step <= 20; step += 1) {
      await touch('touchMove', x, y + (by * step) / 20);
      await frame();
    }
    await touch('touchEnd', x, y + by);
    await settle();
    expect(onExtentChange).toHaveBeenLastCalledWith(
      0.85,
      expect.objectContaining({ reason: 'pointer' }),
    );
    const stop = shown();

    parts().toggle.click();
    await settle();
    parts().toggle.click();
    await settle();

    expect(Math.abs(shown() - stop)).toBeLessThanOrEqual(2);
  });
});

/**
 * An overlay sheet draws its side edges where it is narrower than the screen.
 * At the screen's width the two edges sat on the screen's own, and under
 * `size="full"` the sheet's rule outweighed the one that drops every edge.
 */
describe('an overlay sheet as wide as the screen', () => {
  afterEach(async () => {
    await page.viewport(412, 915);
  });

  const sheet = (props: Partial<DrawerProps>) => {
    render(
      <Drawer defaultOpen side="bottom" {...props}>
        <DrawerPanel>
          <DrawerBody>Body</DrawerBody>
        </DrawerPanel>
      </Drawer>,
    );
    return document.querySelector('[data-ui="drawer"] [data-part="panel"]') as HTMLElement;
  };

  it('draws no side edge on a phone', () => {
    const panel = sheet({});
    expect(getComputedStyle(panel).borderLeftWidth).toBe('0px');
    expect(getComputedStyle(panel).borderRightWidth).toBe('0px');
  });

  it('draws its side edges on a wide screen', async () => {
    await page.viewport(1440, 900);
    const panel = sheet({});
    expect(getComputedStyle(panel).borderLeftWidth).toBe('1px');
  });

  it('draws no edge under size="full" on a wide screen', async () => {
    await page.viewport(1440, 900);
    const panel = sheet({ size: 'full' });
    expect(getComputedStyle(panel).borderLeftWidth).toBe('0px');
    expect(getComputedStyle(panel).borderTopWidth).toBe('0px');
  });
});

/**
 * The slide of a drawer that a transition moves — a side panel, a top sheet —
 * reads two public tokens, one to arrive and one to leave. It read a private
 * property only, so a theme could not retune it.
 */
describe('the slide of a side drawer', () => {
  afterEach(() => {
    document.documentElement.removeAttribute('style');
  });

  const slide = (panel: HTMLElement) => {
    const style = getComputedStyle(panel);
    const index = style.transitionProperty.split(', ').indexOf('translate');
    return style.transitionDuration.split(', ')[index];
  };

  it('arrives in --slotted-drawer-slide-duration and leaves in --slotted-drawer-slide-exit-duration', async () => {
    /* The theme's motion tokens, which the test document does not load. */
    for (const name of ['short', 'medium', 'long', 'instant'])
      document.documentElement.style.setProperty(`--slotted-duration-${name}`, '100ms');
    for (const name of ['enter', 'exit', 'standard'])
      document.documentElement.style.setProperty(`--slotted-easing-${name}`, 'ease');
    document.documentElement.style.setProperty('--slotted-drawer-slide-duration', '240ms');
    document.documentElement.style.setProperty('--slotted-drawer-slide-exit-duration', '160ms');
    const { rerender } = render(
      <Drawer mount="eager" open side="end">
        <DrawerPanel>
          <DrawerBody>Body</DrawerBody>
        </DrawerPanel>
      </Drawer>,
    );
    const panel = document.querySelector('[data-ui="drawer"] [data-part="panel"]') as HTMLElement;
    for (let index = 0; index < 5; index += 1) await frame();
    expect(slide(panel)).toBe('0.24s');

    rerender(
      <Drawer mount="eager" open={false} side="end">
        <DrawerPanel>
          <DrawerBody>Body</DrawerBody>
        </DrawerPanel>
      </Drawer>,
    );
    expect(slide(panel)).toBe('0.16s');
  });
});

/**
 * The separator of a side drawer is a rail inside the panel's edge. Laid over
 * the rows, a 14px transparent strip, every rule that runs the panel's width —
 * the header's, a list's — crossed its lines and its grip; centered on the
 * border it stood half over the page. The panel pads its edge by the rail, so
 * the separator lies wholly inside the panel and no row passes under it, and
 * its reach still meets the 24px target.
 */
describe('the separator of a side drawer', () => {
  it.each([
    ['start', 'ltr'],
    ['end', 'ltr'],
    ['start', 'rtl'],
    ['end', 'rtl'],
  ] as const)('is a rail inside the panel on side %s, %s', async (side, dir) => {
    render(
      <div dir={dir}>
        <Drawer mount="eager" open side={side}>
          <DrawerPanel>
            <DrawerHeader>
              <DrawerTitle>Columns</DrawerTitle>
            </DrawerHeader>
            <DrawerBody>Body</DrawerBody>
            <DrawerResizer aria-label="Columns" />
          </DrawerPanel>
        </Drawer>
      </div>,
    );
    for (let index = 0; index < 5; index += 1) await frame();
    const panel = document.querySelector<HTMLElement>('[data-ui="drawer"] [data-part="panel"]')!;
    await vi.waitFor(() => expect(getComputedStyle(panel).translate).toMatch(/^(none|0px)/));
    const resizer = panel.querySelector<HTMLElement>('[data-part="resizer"]')!;
    const rail = resizer.getBoundingClientRect();
    const inner = panel.getBoundingClientRect();
    const style = getComputedStyle(panel);
    const left = inner.left + parseFloat(style.borderLeftWidth);
    const right = inner.right - parseFloat(style.borderRightWidth);
    const rows = [...panel.children].filter((child) => child !== resizer);
    const reach = getComputedStyle(resizer, '::before');

    expect(rail.left).toBeGreaterThanOrEqual(left - 0.5);
    expect(rail.right).toBeLessThanOrEqual(right + 0.5);
    expect(Math.min(rail.left - left, right - rail.right)).toBeLessThanOrEqual(0.5);
    for (const row of rows) {
      const box = row.getBoundingClientRect();

      expect(Math.min(box.right, rail.right) - Math.max(box.left, rail.left)).toBeLessThanOrEqual(
        0.5,
      );
    }
    expect(parseFloat(reach.width)).toBeGreaterThanOrEqual(24);
  });
});

/**
 * Inside a sheet that moves with its content (`drag="panel"`), a region's
 * scroll passes on to the sheet unless the region carries
 * `data-drawer-drag="none"`. The message scroller contained its overscroll, so
 * a pull at the top of the list did not move the sheet.
 */
describe('a message scroller in a bottom sheet', () => {
  it('passes a pull at its top on to the sheet', async () => {
    render(
      <Drawer defaultOpen side="bottom" size="full">
        <DrawerPanel>
          <DrawerBody>
            <MessageScroller style={{ blockSize: 300 }}>
              <MessageScrollerViewport>
                <MessageScrollerContent>
                  {Array.from({ length: 30 }, (_, index) => (
                    <MessageScrollerItem key={index} messageId={`m${String(index)}`}>
                      <p style={{ blockSize: 40, margin: 0 }}>Message {index + 1}</p>
                    </MessageScrollerItem>
                  ))}
                </MessageScrollerContent>
              </MessageScrollerViewport>
            </MessageScroller>
          </DrawerBody>
        </DrawerPanel>
      </Drawer>,
    );
    for (let index = 0; index < 45; index += 1) await frame();
    const layer = document.querySelector('[data-ui="drawer"]') as HTMLElement;
    const viewport = layer.querySelector('[data-part="viewport"]') as HTMLElement;
    viewport.scrollTop = 0;
    for (let index = 0; index < 3; index += 1) await frame();
    const before = layer.scrollTop;
    const box = viewport.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + 20;

    await touch('touchStart', x, y);
    for (let step = 1; step <= 10; step += 1) {
      await touch('touchMove', x, y + step * 15);
      await frame();
    }
    const during = layer.scrollTop;
    await touch('touchEnd', x, y + 150);

    expect(viewport.scrollTop).toBe(0);
    expect(during).toBeLessThan(before);
  });
});

/**
 * Every opening of a bottom sheet travels from where the panel is — out of
 * sight, or where an interrupted exit left it — up to its stop. Under
 * `size="full"` the first frame drew the panel at the screen's height and the
 * scroll overshot to twice the stop before it eased back; under
 * `size="content"` the first opening, and one 60 ms after a close, jumped.
 */
describe('a bottom sheet’s entrance', () => {
  beforeEach(async () => {
    await page.viewport(390, 844);
    /* Long enough that a main thread held up by a loaded machine still samples the travel. */
    document.documentElement.style.setProperty('--slotted-duration-medium', '200ms');
    document.documentElement.style.setProperty('--slotted-duration-long', '320ms');
    document.documentElement.style.setProperty('--slotted-sheet-slide-duration', '900ms');
  });
  afterEach(async () => {
    document.documentElement.removeAttribute('style');
    await page.viewport(412, 915);
  });

  function Sheet({ size }: { size: 'full' | 'content' }) {
    const [open, setOpen] = useState(false);
    return (
      <>
        <button onClick={() => setOpen((value) => !value)} type="button">
          Toggle
        </button>
        <Drawer
          modal
          onOpenChange={setOpen}
          open={open}
          outsidePress="none"
          side="bottom"
          size={size}
          snapPoints={[0.85]}
        >
          <DrawerPanel>
            <DrawerResizer />
            <DrawerHeader>
              <DrawerTitle>Sheet</DrawerTitle>
            </DrawerHeader>
            <DrawerBody>
              <p>A short body.</p>
            </DrawerBody>
            <DrawerFooter>Footer</DrawerFooter>
          </DrawerPanel>
        </Drawer>
      </>
    );
  }

  /** The panel's top edge and the layer's scroll, once per frame, until both rest. */
  async function sample() {
    const samples: { top: number; scroll: number }[] = [];
    for (let index = 0; index < 600; index += 1) {
      await frame();
      const layer = document.querySelector<HTMLElement>('[data-ui="drawer"]');
      const panel = layer?.querySelector<HTMLElement>('[data-part="panel"]');
      if (!layer || !panel) continue;
      samples.push({ top: panel.getBoundingClientRect().top, scroll: layer.scrollTop });
      if (samples.length > 10 && panel.getAnimations().length === 0 && resting(samples)) break;
    }
    return samples;
  }

  /** The last five samples stand still. */
  function resting(samples: readonly { top: number; scroll: number }[]) {
    const last = samples.slice(-5);
    return last.every(({ top, scroll }) => top === last[0]!.top && scroll === last[0]!.scroll);
  }

  function expectTravel(
    samples: { top: number; scroll: number }[],
    from: number,
    size: 'full' | 'content',
  ) {
    const rest = samples.at(-1)!;
    /* A short body under `content` rests at its own height, below the stop. */
    const stop = size === 'full' ? window.innerHeight * 0.15 : rest.top;
    expect(Math.abs(rest.top - stop)).toBeLessThanOrEqual(2);
    expect(samples[0]!.top).toBeGreaterThanOrEqual(from - 2);
    for (const [index, { top, scroll }] of samples.entries()) {
      expect(top, `frame ${index} above the stop`).toBeGreaterThanOrEqual(stop - 1);
      expect(scroll, `frame ${index} scrolled past the stop`).toBeLessThanOrEqual(rest.scroll + 1);
      if (index > 0)
        expect(top, `frame ${index} went back down`).toBeLessThanOrEqual(
          samples[index - 1]!.top + 1,
        );
    }
    /* Travelled: at least one frame between the start and the stop. */
    expect(samples.some(({ top }) => top > stop + 20 && top < from - 20)).toBe(true);
  }

  it.each(['full', 'content'] as const)(
    'travels up from the edge under size="%s", and again from an interrupted exit',
    async (size) => {
      render(<Sheet size={size} />);
      const toggle = document.querySelector('button') as HTMLElement;
      toggle.click();
      expectTravel(await sample(), window.innerHeight, size);

      toggle.click();
      await new Promise((resolve) => setTimeout(resolve, 60));
      const panel = document.querySelector<HTMLElement>('[data-ui="drawer"] [data-part="panel"]');
      const left = panel?.getBoundingClientRect().top ?? window.innerHeight;
      toggle.click();
      expectTravel(await sample(), left, size);
    },
  );
});

/**
 * The entrance leaves the edge from rest. On the emphasized decelerate curve
 * the first frame of the travel covered about a third of the distance to the
 * stop, and the sheet read as a jump followed by a slow settle.
 */
describe('a bottom sheet’s entrance curve', () => {
  beforeEach(async () => {
    await page.viewport(390, 844);
    /* The motion tokens of `@slotted/themes/default.css`, which this package does not load. */
    const root = document.documentElement.style;
    root.setProperty('--slotted-duration-medium', '200ms');
    root.setProperty('--slotted-duration-long', '320ms');
    root.setProperty('--slotted-easing-standard', 'cubic-bezier(0.2, 0, 0, 1)');
    root.setProperty('--slotted-easing-enter', 'cubic-bezier(0.05, 0.7, 0.1, 1)');
    root.setProperty('--slotted-easing-exit', 'cubic-bezier(0.3, 0, 0.8, 0.15)');
  });
  afterEach(async () => {
    document.documentElement.removeAttribute('style');
    await page.viewport(412, 915);
  });

  it('covers at most a tenth of the distance in its first frame, under the default theme’s tokens', async () => {
    function Sheet() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <button onClick={() => setOpen(true)} type="button">
            Open
          </button>
          <Drawer onOpenChange={setOpen} open={open} side="bottom" size="full" snapPoints={[0.85]}>
            <DrawerPanel>
              <DrawerResizer />
              <DrawerHeader>
                <DrawerTitle>Sheet</DrawerTitle>
              </DrawerHeader>
              <DrawerBody>
                <p>A short body.</p>
              </DrawerBody>
            </DrawerPanel>
          </Drawer>
        </>
      );
    }
    render(<Sheet />);
    document.querySelector<HTMLElement>('button')?.click();
    const panel = await vi.waitFor(() => {
      const node = document.querySelector<HTMLElement>('[data-ui="drawer"] [data-part="panel"]');
      expect(node?.getAnimations()).toHaveLength(1);
      return node!;
    });
    const [travel] = panel.getAnimations();
    const lift = () => new DOMMatrixReadOnly(getComputedStyle(panel).transform).m42;

    /* The curve is read where the travel's own clock puts it, not where a loaded main thread
       happened to sample it: the offset it starts from, and what is left of it one frame in. */
    travel!.pause();
    travel!.currentTime = 0;
    const start = lift();
    travel!.currentTime = 1000 / 60;
    const first = lift();
    travel!.play();
    await travel!.finished;
    await frame();
    const stop = window.innerHeight * 0.15;

    expect(start, 'the panel never moved').toBeGreaterThan(0);
    expect((start - first) / start).toBeLessThanOrEqual(0.1);
    expect(Math.abs(panel.getBoundingClientRect().top - stop)).toBeLessThanOrEqual(2);
  });
});

/**
 * A drawer that edits a record submits from its footer. The form is the panel
 * through `render`, or it is written around the parts inside the panel and
 * draws no box, so the header, the body and the footer keep the panel's rows.
 */
describe('a drawer that is a form', () => {
  const parts = (
    <>
      <DrawerHeader>
        <DrawerTitle>Edit contact</DrawerTitle>
      </DrawerHeader>
      <DrawerBody>
        <input aria-label="Name" defaultValue="Ana" />
        <div style={{ blockSize: 2000 }} />
      </DrawerBody>
      <DrawerFooter>
        <button type="submit">Save</button>
      </DrawerFooter>
    </>
  );

  /** `panel`: the form is the panel. `wrapper`: a form around the parts, inside it. */
  function Record({ form }: { form: 'none' | 'panel' | 'wrapper' }) {
    return (
      <Drawer defaultOpen side="end">
        {form === 'panel' ? (
          <DrawerPanel render={(props) => <form {...props} onSubmit={() => undefined} />}>
            {parts}
          </DrawerPanel>
        ) : (
          <DrawerPanel>{form === 'wrapper' ? <form>{parts}</form> : parts}</DrawerPanel>
        )}
      </Drawer>
    );
  }

  const panel = () => document.querySelector('[data-part="panel"]') as HTMLElement;

  const geometry = () => {
    const box = panel().getBoundingClientRect();
    return ['header', 'body', 'footer'].map((part) => {
      const rect = (
        panel().querySelector(`[data-part="${part}"]`) as HTMLElement
      ).getBoundingClientRect();
      return [rect.left - box.left, rect.top - box.top, rect.width, rect.height].map(Math.round);
    });
  };

  async function settle() {
    for (let index = 0; index < 20; index += 1) await frame();
  }

  async function reference() {
    const shown = render(<Record form="none" />);
    await settle();
    const measured = geometry();
    shown.unmount();
    expect(measured[0]![2]).toBeGreaterThan(0);
    return measured;
  }

  it.each(['panel', 'wrapper'] as const)(
    'keeps the header, the body and the footer in the rows when the form is the %s',
    async (form) => {
      const expected = await reference();
      render(<Record form={form} />);
      await settle();
      const body = panel().querySelector('[data-part="body"]') as HTMLElement;

      expect(geometry()).toEqual(expected);
      expect(body.scrollHeight).toBeGreaterThan(body.clientHeight);
      expect(panel().scrollHeight).toBeLessThanOrEqual(panel().clientHeight);
    },
  );
});
