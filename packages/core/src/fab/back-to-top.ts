import { findScrollParent } from '../sticky-header';

export interface BackToTopOptions {
  button: HTMLElement;
  /** How far down the reader is before the button comes, in pixels. */
  threshold: number;
  scroller?: HTMLElement | null | undefined;
}

export interface BackToTopHandle {
  /** Takes the reader to the top, smoothly unless they asked for less motion. */
  go: () => void;
  destroy: () => void;
}

/** How much of the page was read, from 0 to 1. */
export const READ_PROPERTY = '--slotted-fab-read';

/** Shows the way back once the reader is far from the top, and says how far they are. */
export function createBackToTop(options: BackToTopOptions): BackToTopHandle {
  const { button, threshold } = options;
  const doc = button.ownerDocument;
  const view = doc.defaultView ?? window;
  const scroller = options.scroller ?? findScrollParent(button);
  const box = scroller ?? doc.documentElement;
  const target: HTMLElement | Window = scroller ?? view;
  target.addEventListener('scroll', read, { passive: true });
  read();

  function read() {
    const top = scroller === null ? view.scrollY : box.scrollTop;
    const height = scroller === null ? view.innerHeight : box.clientHeight;
    const length = box.scrollHeight - height;
    button.style.setProperty(
      READ_PROPERTY,
      String(length <= 0 ? 0 : Math.min(1, Math.max(0, top / length))),
    );
    button.toggleAttribute('data-shown', top > threshold);
  }

  function go() {
    const still = view.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    target.scrollTo({ behavior: still ? 'auto' : 'smooth', top: 0 });
  }

  return { go, destroy: () => target.removeEventListener('scroll', read) };
}
