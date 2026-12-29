import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { standAtFoot } from '../toast/foot';
import { fabClearance, observeFabClearance } from './clearance';
import { CLEARANCE_PROPERTY, createFab, INTENT, LIFT_PROPERTY } from './fab';

const BOTTOM = 600;
/** Where the root's line stands: 16 pixels from the bottom of the scroller. */
const LINE = 584;
const HEIGHT = 56;

describe('createFab', () => {
  let scroller: HTMLElement;
  let root: HTMLElement;
  let button: HTMLElement;

  beforeEach(() => {
    vi.useFakeTimers();
    scroller = document.createElement('div');
    scroller.style.overflowY = 'auto';
    Object.defineProperty(scroller, 'scrollHeight', { value: 3000 });
    Object.defineProperty(scroller, 'clientHeight', { value: BOTTOM });
    scroller.getBoundingClientRect = () => rect({ bottom: BOTTOM });
    scroller.innerHTML = `
      <div data-placement="bottom-end">
        <div data-part="stack"><button data-part="button">New order</button></div>
      </div>`;
    root = scroller.querySelector('[data-placement]')!;
    root.getBoundingClientRect = () => rect({ bottom: LINE, top: LINE });
    button = scroller.querySelector('button')!;
    button.getBoundingClientRect = () => rect({ bottom: LINE, left: 300, right: 356 });
    Object.defineProperty(button, 'offsetHeight', { value: HEIGHT });
    document.body.append(scroller);
  });

  afterEach(() => {
    scroller.remove();
    vi.useRealTimers();
  });

  it('folds the label on the way down, and opens it on the way up and at the top', () => {
    const handle = start({ foldOnScroll: true });
    scrollTo(INTENT - 2);
    expect(root.hasAttribute('data-folded')).toBe(false);

    scrollTo(200);
    expect(root.hasAttribute('data-folded')).toBe(true);
    expect(root.hasAttribute('data-concealed')).toBe(false);

    scrollTo(200 - INTENT - 1);
    expect(root.hasAttribute('data-folded')).toBe(false);

    scrollTo(400);
    scrollTo(4);
    expect(root.hasAttribute('data-folded')).toBe(false);
    handle.destroy();
  });

  it('leaves on the way down, and is back once the scroll has rested', () => {
    const handle = start({ hideOnScroll: true });
    scrollTo(200);
    expect(root.hasAttribute('data-concealed')).toBe(true);

    vi.advanceTimersByTime(599);
    expect(root.hasAttribute('data-concealed')).toBe(true);

    vi.advanceTimersByTime(1);
    expect(root.hasAttribute('data-concealed')).toBe(false);
    handle.destroy();
  });

  it('leaves whole: a label that would fold on the same scroll stays as it is', () => {
    const handle = start({ foldOnScroll: true, hideOnScroll: true });
    scrollTo(200);
    expect(root.hasAttribute('data-concealed')).toBe(true);
    expect(root.hasAttribute('data-folded')).toBe(false);

    vi.advanceTimersByTime(600);
    expect(root.hasAttribute('data-concealed')).toBe(false);
    expect(root.hasAttribute('data-folded')).toBe(false);
    handle.destroy();
  });

  it('stays while its actions are open, and comes back for the focus', () => {
    const handle = start({ hideOnScroll: true });
    root.setAttribute('data-open', '');
    scrollTo(200);
    expect(root.hasAttribute('data-concealed')).toBe(false);

    root.removeAttribute('data-open');
    scrollTo(400);
    expect(root.hasAttribute('data-concealed')).toBe(true);

    button.dispatchEvent(new FocusEvent('focusin', { bubbles: true }));
    expect(root.hasAttribute('data-concealed')).toBe(false);
    handle.destroy();
  });

  it('publishes the room it takes, for the stylesheet and for a script', () => {
    const heard = vi.fn();
    const stop = observeFabClearance(heard);
    const handle = start({});

    expect(scroller.style.getPropertyValue(CLEARANCE_PROPERTY)).toBe('84px');
    expect(scroller.style.scrollPaddingBlockEnd).toContain(CLEARANCE_PROPERTY);
    expect(fabClearance()).toBe(84);
    expect(heard).toHaveBeenCalledTimes(1);

    handle.destroy();
    expect(scroller.style.getPropertyValue(CLEARANCE_PROPERTY)).toBe('');
    expect(scroller.style.scrollPaddingBlockEnd).toBe('');
    expect(fabClearance()).toBe(0);
    stop();
  });

  it('takes no room at the bottom from another edge', async () => {
    const handle = start({});
    root.setAttribute('data-placement', 'top-end');
    await Promise.resolve();

    expect(scroller.style.getPropertyValue(CLEARANCE_PROPERTY)).toBe('');
    handle.destroy();
  });

  it('rises over a toast under it, and over no other', async () => {
    const handle = start({});
    const under = region({ left: 0, right: 390 });
    standAtFoot(under, 48);
    await Promise.resolve();
    expect(root.style.getPropertyValue(LIFT_PROPERTY)).toBe('60px');

    standAtFoot(under, null);
    const beside = region({ left: 0, right: 200 });
    standAtFoot(beside, 48);
    await Promise.resolve();
    expect(root.style.getPropertyValue(LIFT_PROPERTY)).toBe('');

    standAtFoot(beside, null);
    under.remove();
    beside.remove();
    handle.destroy();
  });

  function start(options: { foldOnScroll?: boolean; hideOnScroll?: boolean }) {
    return createFab({
      foldOnScroll: false,
      hideOnScroll: false,
      revealDelay: 600,
      root,
      ...options,
    });
  }

  function scrollTo(top: number) {
    scroller.scrollTop = top;
    scroller.dispatchEvent(new Event('scroll'));
  }

  function region(edges: Partial<DOMRect>) {
    const element = document.createElement('section');
    element.setAttribute('data-placement', 'bottom-center');
    element.getBoundingClientRect = () => rect({ bottom: LINE, ...edges });
    document.body.append(element);

    return element;
  }
});

function rect(edges: Partial<DOMRect>): DOMRect {
  return { bottom: 0, height: 0, left: 0, right: 0, top: 0, width: 0, ...edges } as DOMRect;
}
