/**
 * Where each message stands, in a column and in a pile, measured once for both
 * bindings.
 *
 * Every message is positioned at the edge `placement` names and moved to its
 * place by `translate`, in both arrangements, so a message that arrives or
 * leaves moves the others in motion rather than by a reflow. The stylesheet
 * cannot work the places out by itself: messages are not all the same height.
 *
 * ── A message that is leaving holds no place ────────────────────────────
 *
 * It keeps the place it had while it fades, and the others close the gap at
 * once, under it. Counted until it was removed, it held every message behind
 * it still for the length of its exit, and the column then moved in a second
 * step; a column laid out in flow moved them by a whole height in one frame.
 */

import { standAtFoot } from './foot';

/** The four values the stylesheet reads, one per message and two for the region. */
const HEIGHT = '--slotted-toast-height';
const OFFSET = '--slotted-toast-stack-offset';
const FRONT = '--slotted-toast-front-height';
const TOTAL = '--slotted-toast-stack-height';

/**
 * How far each message is from the front, counted over the messages that
 * stay. A leaving message keeps the index of the place it is leaving.
 */
export function pileIndices(leaving: readonly boolean[]): number[] {
  let staying = 0;

  return leaving.map((gone) => {
    const index = staying;
    if (!gone) staying += 1;
    return index;
  });
}

/**
 * Measures the messages of `region` now and on every change of their size.
 * `leaving` is read in the order the messages are in the document, newest
 * first. Returns the function that stops observing.
 */
export function observeToastPile(region: HTMLElement, leaving: readonly boolean[]): () => void {
  const list = region.querySelector<HTMLElement>('[data-part="list"]');
  const view = region.ownerDocument.defaultView;
  if (list === null || view === null) return () => undefined;

  const measure = () => {
    const items = [...list.querySelectorAll<HTMLElement>('[data-part="item"]')];
    const gap = Number.parseFloat(view.getComputedStyle(list).rowGap) || 0;
    let offset = 0;
    let front = 0;

    items.forEach((item, index) => {
      const height = naturalHeight(item);
      item.style.setProperty(HEIGHT, `${String(height)}px`);
      if (leaving[index] === true) return;

      item.style.setProperty(OFFSET, `${String(offset)}px`);
      if (offset === 0) {
        front = height;
        region.style.setProperty(FRONT, `${String(height)}px`);
      }
      offset += height + gap;
    });

    /* The open pile's whole height, so its gaps are the region's. */
    const total = Math.max(0, offset - gap);
    region.style.setProperty(TOTAL, `${String(total)}px`);
    /* An open pile is read over the page: what stands beside it keeps to the closed one's height. */
    standAtFoot(region, region.getAttribute('data-stacking') === 'stack' ? front : total);
  };
  const leave = () => standAtFoot(region, null);

  measure();
  if (typeof view.ResizeObserver !== 'function') return leave;

  const observer = new view.ResizeObserver(measure);
  for (const item of list.querySelectorAll('[data-part="item"]')) observer.observe(item);

  return () => {
    observer.disconnect();
    leave();
  };
}

/**
 * A message's own height, which is not the height it is drawn at: a closed
 * pile draws every message at the front one's height, and an opening one
 * animates it. The override is lifted for the one read, and not at all while
 * the height is moving, because lifting it then cancels the movement — the
 * last measurement stands until the transition ends and the observer fires
 * again. Chrome names the logical property's transition by its physical one.
 */
function naturalHeight(item: HTMLElement): number {
  const moving =
    typeof item.getAnimations === 'function' &&
    item
      .getAnimations()
      .some((animation) =>
        ['block-size', 'height', 'width'].includes(
          (animation as Animation & { transitionProperty?: string }).transitionProperty ?? '',
        ),
      );
  if (moving) {
    const last = Number.parseFloat(item.style.getPropertyValue(HEIGHT));
    if (!Number.isNaN(last)) return last;
  }

  const inline = item.style.blockSize;
  item.style.blockSize = 'auto';
  const height = item.getBoundingClientRect().height;
  item.style.blockSize = inline;

  return height;
}
