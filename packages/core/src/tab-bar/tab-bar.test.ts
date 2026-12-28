import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { createTabBar, INTENT, observeCurrent, SHIFT_PROPERTY, SIZE_PROPERTY } from './tab-bar';

const HEIGHT = 64;
/** The furthest the scroller goes: 3000 of content in a box of 600. */
const END = 2400;

describe('createTabBar', () => {
  let scroller: HTMLElement;
  let root: HTMLElement;
  let resized: () => void;

  beforeEach(() => {
    vi.useFakeTimers();
    vi.stubGlobal(
      'ResizeObserver',
      class {
        constructor(callback: () => void) {
          resized = callback;
        }

        observe() {}

        disconnect() {}
      },
    );
    scroller = document.createElement('div');
    scroller.style.overflowY = 'auto';
    Object.defineProperty(scroller, 'scrollHeight', { value: 3000 });
    Object.defineProperty(scroller, 'clientHeight', { value: 600 });
    scroller.getBoundingClientRect = () => rect(0, 600);
    root = document.createElement('nav');
    root.style.position = 'sticky';
    root.getBoundingClientRect = () => rect(600 - HEIGHT, 600);
    scroller.append(root);
    document.body.append(scroller);
  });

  afterEach(() => {
    scroller.remove();
    vi.unstubAllGlobals();
    vi.useRealTimers();
  });

  it('publishes on its scroller the height it covers, and holds focus clear of it', () => {
    const handle = createTabBar({ root, hideOnScroll: false });
    resized();

    expect(scroller.style.getPropertyValue(SIZE_PROPERTY)).toBe('64px');
    expect(scroller.style.scrollPaddingBlockEnd).toBe(`var(${SIZE_PROPERTY}, 0px)`);

    handle.destroy();
    expect(scroller.style.getPropertyValue(SIZE_PROPERTY)).toBe('');
    expect(scroller.style.scrollPaddingBlockEnd).toBe('');
  });

  it('keeps the scroll padding the application wrote', () => {
    scroller.style.scrollPaddingBlockEnd = '120px';
    const handle = createTabBar({ root, hideOnScroll: false });
    resized();
    expect(scroller.style.scrollPaddingBlockEnd).toBe('120px');

    handle.destroy();
    expect(scroller.style.scrollPaddingBlockEnd).toBe('120px');
  });

  it('publishes nothing in the flow, where it covers nothing', () => {
    root.style.position = 'static';
    const handle = createTabBar({ root, hideOnScroll: false });
    resized();

    expect(scroller.style.getPropertyValue(SIZE_PROPERTY)).toBe('');
    expect(scroller.style.scrollPaddingBlockEnd).toBe('');
    handle.destroy();
  });

  it('leaves once the reader is on the way down, and is back once they turn, only when asked to', () => {
    const still = createTabBar({ root, hideOnScroll: false });
    scrollTo(400);
    expect(away()).toBe(false);
    still.destroy();

    const handle = createTabBar({ root, hideOnScroll: true });
    scrollTo(400 + INTENT - 1);
    expect(away()).toBe(false);

    scrollTo(400 + INTENT);
    expect([away(), shift()]).toEqual([true, '64px']);

    scrollTo(400);
    expect([away(), shift()]).toEqual([false, '']);
    handle.destroy();
  });

  /**
   * Followed to the pixel, the bar turned with every tremor of the hand and
   * stood between two pixels of the screen: it shook, and its words blurred.
   */
  it('answers an unsteady finger with one move, and writes nothing in between', async () => {
    const handle = createTabBar({ root, hideOnScroll: true });
    let writes = 0;
    const observer = new MutationObserver((records) => {
      writes += records.length;
    });
    observer.observe(root, { attributes: true });

    let top = 200;
    for (let step = 0; step < 60; step += 1) {
      top += 1.3 + Math.sin(step * 1.9) * 2.6;
      scrollTo(top);
    }

    await Promise.resolve();
    expect(away()).toBe(true);
    expect(writes).toBe(2);
    observer.disconnect();
    handle.destroy();
  });

  it('is whole at both ends of the content, where its place in the flow is', () => {
    const handle = createTabBar({ root, hideOnScroll: true });
    scrollTo(1000);
    expect(away()).toBe(true);

    scrollTo(END - HEIGHT + 1);
    expect(away()).toBe(false);

    scrollTo(END);
    expect(away()).toBe(false);

    /* So close to the end, leaving would only be coming back. */
    scrollTo(END - HEIGHT * 2);
    scrollTo(END - HEIGHT * 2 + INTENT * 2);
    expect(away()).toBe(false);

    scrollTo(1000);
    scrollTo(1200);
    expect(away()).toBe(true);
    scrollTo(0);
    expect(away()).toBe(false);
    handle.destroy();
  });

  it('comes back for focus and for a new section, and stays for a focus the reader sees', () => {
    const link = document.createElement('a');
    root.append(link);
    const handle = createTabBar({ root, hideOnScroll: true });
    scrollTo(300);
    link.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    expect(away()).toBe(false);

    scrollTo(600);
    handle.show();
    expect(away()).toBe(false);

    link.tabIndex = 0;
    link.focus();
    const seen = vi.spyOn(link, 'matches').mockReturnValue(true);
    scrollTo(900);
    expect(away()).toBe(false);

    seen.mockReturnValue(false);
    scrollTo(1200);
    expect(away()).toBe(true);

    handle.destroy();
    expect([away(), shift()]).toEqual([false, '']);
  });

  it('stays in the flow, where an empty band would be left', () => {
    root.style.position = 'static';
    const handle = createTabBar({ root, hideOnScroll: true });
    scrollTo(300);

    expect(away()).toBe(false);
    handle.destroy();
  });

  it('marks the root while the virtual keyboard is open', () => {
    const viewport = Object.assign(new EventTarget(), { height: 800, scale: 1 });
    vi.stubGlobal('visualViewport', viewport);
    vi.stubGlobal('matchMedia', () => ({ matches: true }));
    vi.stubGlobal('innerHeight', 800);
    const field = document.createElement('input');
    scroller.append(field);
    const handle = createTabBar({ root, hideOnScroll: false });
    expect(root.hasAttribute('data-keyboard')).toBe(false);

    field.focus();
    viewport.height = 420;
    viewport.dispatchEvent(new Event('resize'));
    expect(root.getAttribute('data-keyboard')).toBe('open');

    viewport.height = 800;
    viewport.dispatchEvent(new Event('resize'));
    /* Said rather than withdrawn: it is what the bar's way back starts from. */
    expect(root.getAttribute('data-keyboard')).toBe('closed');

    handle.destroy();
    expect(root.hasAttribute('data-keyboard')).toBe(false);
  });

  function scrollTo(top: number) {
    Object.defineProperty(scroller, 'scrollTop', { configurable: true, value: top });
    scroller.dispatchEvent(new Event('scroll'));
  }

  function shift() {
    return root.style.getPropertyValue(SHIFT_PROPERTY);
  }

  function away() {
    return root.hasAttribute('data-concealed');
  }
});

describe('observeCurrent', () => {
  it('follows the current destination a router writes on its own link', async () => {
    const list = document.createElement('ul');
    list.innerHTML = '<li><a href="#a">Reports</a></li><li><a href="#b">Billing</a></li>';
    const link = list.querySelectorAll('a')[1] as HTMLElement;
    const seen: boolean[] = [];
    const stop = observeCurrent(list, (current) => seen.push(current));
    expect(seen).toEqual([false]);

    link.setAttribute('aria-current', 'page');
    await Promise.resolve();
    expect(seen).toEqual([false, true]);

    link.setAttribute('aria-current', 'false');
    await Promise.resolve();
    expect(seen).toEqual([false, true, false]);

    stop();
    link.setAttribute('aria-current', 'page');
    await Promise.resolve();
    expect(seen).toEqual([false, true, false]);
  });
});

function rect(top: number, bottom: number) {
  return { bottom, height: bottom - top, top } as DOMRect;
}
