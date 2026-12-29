/**
 * What a bar of destinations at the foot of the screen needs a script for: the
 * room it covers, published for what stands above it; stepping aside while the
 * reader scrolls down; and leaving while the virtual keyboard is open. The
 * picture and the links need none of it.
 */

import { observeKeyboard } from '../measure';
import { observeScrollDirection } from '../scroll-direction';
import type { ScrollMotion } from '../scroll-direction';
import { findScrollParent } from '../sticky-header';

export interface TabBarOptions {
  root: HTMLElement;
  /** Whether the bar leaves once the reader scrolls down, and is back once they scroll up. */
  hideOnScroll: boolean;
}

export interface TabBarHandle {
  /** Brings the bar back whole, with the transition. */
  show: () => void;
  destroy: () => void;
}

/**
 * The height the bar covers at the bottom of its scroller, safe area included,
 * written on the scroller: a floating button, a toast or a sticky footer
 * stands above the bar by reading it.
 */
export const SIZE_PROPERTY = '--slotted-tab-bar-block-size';
/** How far the bar goes to leave its scroller, in pixels: absent while it is in. */
export const SHIFT_PROPERTY = '--slotted-tab-bar-shift';
/** How far the scroll goes one way before the bar takes it for a decision, in pixels. */
export const INTENT = 16;
/** Closer to the end than this many of its own heights, the bar does not leave: it would only come back. */
const END_HEIGHTS = 3;
/** What keeps a focused element clear of the bar (WCAG 2.4.11). */
const SCROLL_PADDING = `var(${SIZE_PROPERTY}, 0px)`;

/**
 * Runs a tab bar at the foot of the screen: publishes the room it covers, and
 * hides it on scroll and under the keyboard.
 */
export function createTabBar({ root, hideOnScroll }: TabBarOptions): TabBarHandle {
  const doc = root.ownerDocument;
  const view = doc.defaultView ?? window;
  const scroller = findScrollParent(root);
  const target = scroller ?? doc.documentElement;

  const stopKeyboard = observeKeyboard(view, (open) => {
    root.setAttribute('data-keyboard', open ? 'open' : 'closed');
  });
  const stopScroll = hideOnScroll ? observeScrollDirection(scroller, follow, view) : undefined;
  root.addEventListener('focusin', show);
  const sizes = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(publish);
  sizes?.observe(root, { box: 'border-box' });

  /** Whether the bar stands over content. In the flow it has a row of its own. */
  function covers() {
    return view.getComputedStyle(root).position !== 'static';
  }

  /**
   * The bar answers the way the scroll goes, and not each pixel of it: two
   * writes a gesture, and the transition between them is the compositor's. A
   * finger is never steady, and a bar that follows it to the pixel shakes with
   * it and stands between two pixels of the screen, where its words blur.
   */
  function follow({ direction, top, travel }: ScrollMotion) {
    const { height } = root.getBoundingClientRect();
    const decided = travel >= INTENT;

    if (root.hasAttribute('data-concealed')) {
      /* The bar's place in the flow is the end of the content: away there, it leaves a band empty. */
      if (toEnd(top) < height || (decided && direction === 'up')) show();

      return;
    }

    if (!decided || direction !== 'down' || toEnd(top) < height * END_HEIGHTS) return;

    if (covers() && !focusShown()) hide();
  }

  /** What is left to scroll below `top`, in pixels. */
  function toEnd(top: number) {
    const box = scroller ?? doc.documentElement;
    const height = scroller === null ? view.innerHeight : box.clientHeight;

    return box.scrollHeight - height - top;
  }

  /** A press leaves the focus on a destination; only a focus the reader sees holds the bar. */
  function focusShown() {
    const active = doc.activeElement;

    return active !== null && root.contains(active) && active.matches(':focus-visible');
  }

  function hide() {
    const bottom = scroller === null ? view.innerHeight : scroller.getBoundingClientRect().bottom;
    const shift = Math.max(0, Math.ceil(bottom - root.getBoundingClientRect().top));

    root.style.setProperty(SHIFT_PROPERTY, `${shift}px`);
    root.setAttribute('data-concealed', '');
  }

  function show() {
    root.style.removeProperty(SHIFT_PROPERTY);
    root.removeAttribute('data-concealed');
  }

  function publish() {
    const { height } = root.getBoundingClientRect();
    if (height === 0 || !covers()) {
      withdraw();
      show();

      return;
    }

    target.style.setProperty(SIZE_PROPERTY, `${height}px`);
    if (target.style.scrollPaddingBlockEnd === '') {
      target.style.scrollPaddingBlockEnd = SCROLL_PADDING;
    }
  }

  function withdraw() {
    target.style.removeProperty(SIZE_PROPERTY);
    if (target.style.scrollPaddingBlockEnd === SCROLL_PADDING) {
      target.style.scrollPaddingBlockEnd = '';
    }
  }

  return {
    show,
    destroy: () => {
      sizes?.disconnect();
      stopKeyboard();
      stopScroll?.();
      root.removeEventListener('focusin', show);
      show();
      root.removeAttribute('data-keyboard');
      withdraw();
    },
  };
}

/**
 * Whether a list holds the current destination, read from `aria-current`
 * itself: a router's own link writes the attribute on its own schedule, so the
 * DOM is the one place both it and the bar's value can be read.
 */
export function observeCurrent(
  list: HTMLElement,
  onChange: (current: boolean) => void,
): () => void {
  const read = () => list.querySelector('[aria-current]:not([aria-current="false"])') !== null;
  let current = read();
  onChange(current);

  const observer = new MutationObserver(() => {
    const next = read();
    if (next === current) return;

    current = next;
    onChange(current);
  });
  observer.observe(list, {
    attributeFilter: ['aria-current'],
    attributes: true,
    childList: true,
    subtree: true,
  });

  return () => observer.disconnect();
}
