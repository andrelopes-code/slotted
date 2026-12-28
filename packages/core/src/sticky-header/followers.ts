/**
 * What sticks under an elastic header — a section's header, a table's column
 * header, a consumer's own sticky aside — while that header is away.
 *
 * Each one waits at the edge, under the header, and the slide uncovers it.
 * The offset is written on the element that sticks and not through
 * `--slotted-page-sticky-top`: that property is inherited, and every write of
 * it recalculates the style of every element on the page, 311 ms at 3,900
 * elements, on each turn of the scroll. Finding them reads one property per
 * element, 4.5 ms on the same page.
 */

import { findScrollParent } from './scroll-parent';

export interface Followers {
  /**
   * Moves everything that sticks under the chrome up by `covered`, the height
   * the chrome takes. Called again, it takes in what arrived since.
   */
  lift: (covered: number) => void;
  /** Gives each one its own offset back. */
  restore: () => void;
}

export function createFollowers(root: HTMLElement, scroller: HTMLElement | null): Followers {
  const view = root.ownerDocument.defaultView;
  /** Each lifted element, with the inline `top` it had. */
  const lifted = new Map<HTMLElement, string>();

  function lift(covered: number) {
    if (view === null || covered <= 0) return;

    const scope = scroller ?? root.ownerDocument.body;
    const found: [HTMLElement, number][] = [];
    for (const element of scope.querySelectorAll<HTMLElement>('*')) {
      const style = view.getComputedStyle(element);
      if (style.position !== 'sticky' || lifted.has(element) || root.contains(element)) continue;

      const top = Number.parseFloat(style.top);
      if (top >= covered && findScrollParent(element) === scroller) found.push([element, top]);
    }

    /* Written after every read, so the scan forces one layout and not one per element. */
    for (const [element, top] of found) {
      lifted.set(element, element.style.top);
      element.style.top = `${top - covered}px`;
    }
  }

  function restore() {
    for (const [element, top] of lifted) element.style.top = top;
    lifted.clear();
  }

  return { lift, restore };
}
