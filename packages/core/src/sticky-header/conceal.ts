/**
 * The header that steps aside while the reader scrolls down and comes back
 * the moment they scroll up — the top bar of a phone browser, Material's
 * `enterAlways`. It follows the finger rather than playing an animation: each
 * pixel scrolled down slides the stuck header up by a pixel until it is gone,
 * and each pixel back slides it in again. When the scroll comes to rest
 * half-way, it settles on the nearer end with a transition — out only once the
 * room it takes in the flow has left the scrollport too.
 *
 * The slide is a `translate` the stylesheet reads from `SHIFT_PROPERTY`, so
 * it moves on the compositor and changes no layout. The header stays in the
 * accessibility tree; focus moving into it brings it back whole, and holds it
 * while the focus is one the reader sees: a caret or a keyboard's ring. The
 * focus a press leaves on a tab or a toggle does not.
 */

import { observeScrollDirection } from '../scroll-direction';
import type { ScrollMotion } from '../scroll-direction';

export interface ConcealOptions {
  root: HTMLElement;
  /** The element the header scrolls inside, or `null` for the viewport. */
  scroller: HTMLElement | null;
  /** Whether the header may slide away now: elastic, compact and not held. */
  enabled: () => boolean;
  /** Whether the header holds at its sticky offset. A header still in the flow scrolls on its own. */
  stuck: () => boolean;
  /** How far the header slides to leave the scrollport: from the edge to its lowest part. */
  extent: () => number;
  /**
   * How far the scroll has gone since the header began to hold. The header
   * never slides further than that: its place in the flow would still be in
   * the scrollport, and an empty band would stand where it was.
   */
  travel: () => number;
  /** The slide changed, or is about to with a transition. */
  onMoved: () => void;
  /** The scroll came to rest, and the header settled on one end. */
  onRest?: () => void;
}

export interface ConcealHandle {
  /** Whether the header is out of the scrollport whole. */
  concealed: () => boolean;
  /** Brings the header back whole, with the transition. */
  show: () => void;
  /**
   * The engine moved the scroll by `delta` pixels to keep the content still
   * while the header's room in the flow changed. The reader scrolled nothing,
   * so the header does not slide for it.
   */
  moved: (delta: number) => void;
  destroy: () => void;
}

/** The custom property the root reads for how far it has slid up, in pixels. */
export const SHIFT_PROPERTY = '--slotted-page-header-shift';
/**
 * The custom property the root reads for how long the slide takes: nought
 * while it follows the scroll, absent while it settles. Only the slide's own
 * duration, so an area that opened in place still leaves with its transition
 * as the scroll goes on.
 */
export const SLIDE_DURATION_PROPERTY = '--slotted-page-header-slide-duration';
/** How long the scroll rests before a half-way header settles, in milliseconds. */
export const SCROLL_IDLE = 150;

/**
 * How far the header stands slid up now, in pixels: part-way through a
 * settling transition, the place it is drawn at and not the one it goes to.
 */
export function slideOf(root: HTMLElement): number {
  const translate = root.ownerDocument.defaultView?.getComputedStyle(root).translate ?? 'none';

  return -(Number.parseFloat(translate.split(' ')[1] ?? '') || 0);
}

export function createConceal(options: ConcealOptions): ConcealHandle {
  const { root, scroller } = options;
  const view = root.ownerDocument.defaultView ?? window;
  let shift = 0;
  let concealed = false;
  /** Whether the slide follows the scroll, with the transition off. */
  let tracking = false;
  /** The scroll position the header began to hold at, read as each slide begins. */
  let heldFrom = 0;
  /** What the engine moved the scroll by since the last event, which is no scroll of the reader's. */
  let own = 0;
  let idle: ReturnType<typeof setTimeout> | undefined;
  const stop = observeScrollDirection(scroller, follow, view);

  function follow(motion: ScrollMotion) {
    const delta = motion.delta - own;
    /* A position the browser rounds to a device pixel leaves a fraction of one. */
    const still = own !== 0 && Math.abs(delta) < 1;
    own = 0;
    if (!options.enabled() || motion.top <= 0) {
      settle(0);

      return;
    }

    if (still) return;

    if (shift === 0) {
      /* A header still travelling with the content has not stuck yet: it
         leaves by scrolling, and a slide on top of that would double it. */
      if (delta < 0 || !options.stuck()) return;

      heldFrom = motion.top - options.travel();
    }

    if (focusShown()) return;

    if (!tracking) {
      /* Caught part-way through settling, the slide goes on from where it is drawn. */
      shift = slideOf(root);
      tracking = true;
      root.style.setProperty(SLIDE_DURATION_PROPERTY, '0s');
    }

    const extent = options.extent();
    const travelled = motion.top - heldFrom;
    write(Math.max(0, Math.min(shift + delta, extent, travelled)));
    clearTimeout(idle);
    idle = setTimeout(() => {
      const out = shift > extent / 2 && travelled >= extent;
      settle(out ? extent : 0);
      options.onRest?.();
    }, SCROLL_IDLE);
  }

  function focusShown() {
    const active = root.ownerDocument.activeElement;

    return active !== null && root.contains(active) && active.matches(':focus-visible');
  }

  /** Moves to `next` with the stylesheet's transition. */
  function settle(next: number) {
    clearTimeout(idle);
    if (tracking) {
      tracking = false;
      root.style.removeProperty(SLIDE_DURATION_PROPERTY);
    }

    if (next !== shift) write(next);
  }

  function write(next: number) {
    shift = next;
    if (next === 0) root.style.removeProperty(SHIFT_PROPERTY);
    else root.style.setProperty(SHIFT_PROPERTY, `${onPixel(next)}px`);

    concealed = next > 0 && next >= options.extent();
    options.onMoved();
  }

  /** The nearest whole pixel of the screen: between two of them the words are drawn blurred. */
  function onPixel(length: number) {
    const density = view.devicePixelRatio || 1;

    return Math.round(length * density) / density;
  }

  function onFocusIn() {
    settle(0);
  }

  root.addEventListener('focusin', onFocusIn);

  return {
    concealed: () => concealed,
    show: () => settle(0),
    moved: (delta) => {
      own += delta;
      heldFrom += delta;
    },
    destroy: () => {
      stop();
      settle(0);
      root.removeEventListener('focusin', onFocusIn);
    },
  };
}
