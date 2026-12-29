/**
 * What a floating button needs a script for where it stands: folding its label
 * and stepping aside as the reader scrolls, rising over a toast and over the
 * virtual keyboard, and publishing the room it takes. The corner, the look and
 * every movement are the stylesheet's.
 */

import { observeKeyboardInset } from '../measure';
import { observeScrollDirection } from '../scroll-direction';
import type { ScrollMotion } from '../scroll-direction';
import { findScrollParent, STICKY_TOP_PROPERTY } from '../sticky-header';
import { observeToastFeet, toastFeet } from '../toast/foot';
import { claimFabClearance } from './clearance';

export interface FabOptions {
  root: HTMLElement;
  /** Whether the label folds away while the reader scrolls down. A button that leaves keeps it. */
  foldOnScroll: boolean;
  /** Whether the button leaves while the reader scrolls down. */
  hideOnScroll: boolean;
  /** How long the scroll rests before a button that left is back, in milliseconds. */
  revealDelay: number;
  /** What the reader scrolls, where the button is not written inside it. */
  scroller?: HTMLElement | null | undefined;
}

export interface FabHandle {
  /** Brings the button back, with the transition. */
  show: () => void;
  destroy: () => void;
}

/** The room the button takes at the bottom of its scroller, written on that scroller. */
export const CLEARANCE_PROPERTY = '--slotted-fab-clearance';
/** How far the button stands above its corner, over a toast or the keyboard. */
export const LIFT_PROPERTY = '--slotted-fab-lift';
/** How far down a page header reaches over the edge a button at the top stands at. */
export const DROP_PROPERTY = '--slotted-fab-drop';
/** How far the scroll goes one way before the button takes it for a decision, in pixels. */
export const INTENT = 16;
/** The air above the button, and between it and what it rises over, in pixels. */
const AIR = 12;
/** What keeps a focused element clear of the button (WCAG 2.4.11). */
const SCROLL_PADDING = `var(${CLEARANCE_PROPERTY}, 0px)`;
/** What gives the root its height on the screen: the button, or the group of them. */
const STANDING = ':scope > [data-part="stack"] > :is([data-part="button"], [data-part="group"])';

/** Folds, hides, lifts and drops a floating button as the page around it moves, until `destroy`. */
export function createFab(options: FabOptions): FabHandle {
  const { root, foldOnScroll, hideOnScroll, revealDelay } = options;
  const doc = root.ownerDocument;
  const view = doc.defaultView ?? window;
  const scroller = options.scroller ?? findScrollParent(root);
  const target = scroller ?? doc.documentElement;
  const padding = target.style.scrollPaddingBlockEnd;
  let covered = 0;
  let header: HTMLElement | undefined;
  let rest: number | undefined;
  let queued = 0;

  const stops = [
    observeKeyboardInset(view, (pixels) => {
      if (pixels === covered) return;

      covered = pixels;
      place();
    }),
    observeToastFeet(place),
  ];
  if (foldOnScroll || hideOnScroll) stops.push(observeScrollDirection(scroller, follow, view));
  root.addEventListener('focusin', show);
  view.addEventListener('resize', place);
  (scroller ?? view).addEventListener('scroll', drop, { passive: true });
  const sizes = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(placeNext);
  const standing =
    root.querySelector<HTMLElement>(STANDING) ??
    root.querySelector<HTMLElement>('[data-part="back-to-top"]');
  if (standing !== null) sizes?.observe(standing);
  sizes?.observe(target);
  const places = new MutationObserver(place);
  places.observe(root, { attributeFilter: ['data-hidden', 'data-placement', 'data-position'] });
  place();

  function follow({ direction, top, travel }: ScrollMotion) {
    const decided = travel >= INTENT;
    /* One scroll, one answer: a button that folds as it leaves is two movements at once. */
    if (foldOnScroll && !hideOnScroll) {
      if (top < INTENT || (decided && direction === 'up')) root.removeAttribute('data-folded');
      else if (decided && direction === 'down') root.setAttribute('data-folded', '');
    }
    if (!hideOnScroll) return;

    view.clearTimeout(rest);
    if (top < INTENT || (decided && direction === 'up')) show();
    else if (decided && direction === 'down' && !held()) root.setAttribute('data-concealed', '');
    if (root.hasAttribute('data-concealed')) rest = view.setTimeout(show, revealDelay);
  }

  /** A press leaves the focus on the button; only a focus the reader sees holds it, and open actions do. */
  function held() {
    const active = doc.activeElement;
    const seen = active !== null && root.contains(active) && active.matches(':focus-visible');

    return seen || root.hasAttribute('data-open') || root.hasAttribute('data-dragging');
  }

  function show() {
    root.removeAttribute('data-concealed');
  }

  function atFoot() {
    return (root.getAttribute('data-placement') ?? '').startsWith('bottom');
  }

  /**
   * The room of the button is padding of the page, so the page measured here
   * grows by what `place` writes: written while the sizes are still being told,
   * the browser reports a loop to the application's error monitor.
   */
  function placeNext() {
    view.cancelAnimationFrame(queued);
    queued = view.requestAnimationFrame(place);
  }

  /** The root is a line at the edge its button stands on, so its own box says where that is. */
  function place() {
    header = [...target.querySelectorAll<HTMLElement>('[data-ui="page-header"]')].find(
      (element) => findScrollParent(element) === scroller,
    );
    drop();
    if (standing === null || !atFoot()) {
      root.style.removeProperty(LIFT_PROPERTY);
      withdraw();

      return;
    }

    const line = root.getBoundingClientRect().bottom;
    lift(line);
    publish(line);
  }

  /**
   * A header that is seen, in part or whole, keeps all its room, and gives it
   * back once it is out: two places and one movement between them, where a
   * button that followed its edge would tremble with the scroll.
   */
  function drop() {
    if (!atTop() && !root.hasAttribute('data-movable')) return;

    const edge = scroller?.getBoundingClientRect().top ?? 0;
    const held =
      edge + (Number.parseFloat(target.style.getPropertyValue(STICKY_TOP_PROPERTY)) || 0);
    const end = header?.getBoundingClientRect().bottom ?? held;
    const over = end > held + 1 ? end + (scroller?.scrollTop ?? view.scrollY) : held;
    const pixels = Math.round(root.getAttribute('data-position') === 'sticky' ? over - edge : over);

    if (header === undefined || pixels <= 0) root.style.removeProperty(DROP_PROPERTY);
    else root.style.setProperty(DROP_PROPERTY, `${pixels}px`);
  }

  function atTop() {
    return (root.getAttribute('data-placement') ?? '').startsWith('top');
  }

  function lift(line: number) {
    const { left, right } = standing!.getBoundingClientRect();
    const over = toastFeet()
      .filter((foot) => foot.left < right && foot.right > left)
      .map((foot) => line - foot.top + AIR);
    const keys = covered === 0 ? 0 : line - (view.innerHeight - covered) + AIR;
    const pixels = Math.max(0, Math.round(Math.max(keys, ...over)));

    if (pixels === 0) root.style.removeProperty(LIFT_PROPERTY);
    else root.style.setProperty(LIFT_PROPERTY, `${pixels}px`);
  }

  function publish(line: number) {
    const bottom = scroller === null ? view.innerHeight : scroller.getBoundingClientRect().bottom;
    const room = Math.ceil(bottom - line + standing!.offsetHeight + AIR);
    if (root.hasAttribute('data-hidden') || standing!.offsetHeight === 0 || room <= 0) {
      withdraw();

      return;
    }

    target.style.setProperty(CLEARANCE_PROPERTY, `${room}px`);
    target.style.scrollPaddingBlockEnd = SCROLL_PADDING;
    claimFabClearance(root, room);
  }

  function withdraw() {
    target.style.removeProperty(CLEARANCE_PROPERTY);
    if (target.style.scrollPaddingBlockEnd === SCROLL_PADDING) {
      target.style.scrollPaddingBlockEnd = padding;
    }
    claimFabClearance(root, null);
  }

  return {
    show,
    destroy: () => {
      for (const stop of stops) stop();
      view.clearTimeout(rest);
      view.cancelAnimationFrame(queued);
      view.removeEventListener('resize', place);
      (scroller ?? view).removeEventListener('scroll', drop);
      root.removeEventListener('focusin', show);
      sizes?.disconnect();
      places.disconnect();
      show();
      root.removeAttribute('data-folded');
      root.style.removeProperty(LIFT_PROPERTY);
      root.style.removeProperty(DROP_PROPERTY);
      withdraw();
    },
  };
}
