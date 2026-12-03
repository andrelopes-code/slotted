/** Half a pixel of scroll left to go reads as none: fractional layouts round. */
const SAME_PX = 1;

/**
 * Writes `data-scrollable` on an element that scrolls along its inline axis:
 * `start`, `end`, or both, for each edge the reader can still scroll toward,
 * and nothing while its content fits. A stylesheet fades the content into an
 * edge that has more, the sign of a line of chips that draws no scrollbar.
 *
 * The answer follows a scroll, a resize of the element and a change of what
 * it holds. Returns the function that stops watching and takes the attribute
 * away.
 */
export function watchScrollEdges(element: HTMLElement): () => void {
  const update = () => {
    const room = element.scrollWidth - element.clientWidth;
    /* Negative in a right-to-left document, which counts from the start edge too. */
    const scrolled = Math.abs(element.scrollLeft);
    const edges = [
      room > SAME_PX && scrolled > SAME_PX ? 'start' : '',
      room > SAME_PX && room - scrolled > SAME_PX ? 'end' : '',
    ]
      .filter(Boolean)
      .join(' ');

    if (edges === '') element.removeAttribute('data-scrollable');
    else if (element.getAttribute('data-scrollable') !== edges) {
      element.setAttribute('data-scrollable', edges);
    }
  };

  const view = element.ownerDocument.defaultView;
  const resize =
    view !== null && typeof view.ResizeObserver === 'function'
      ? new view.ResizeObserver(update)
      : null;
  const mutation =
    view !== null && typeof view.MutationObserver === 'function'
      ? new view.MutationObserver(update)
      : null;

  element.addEventListener('scroll', update, { passive: true });
  resize?.observe(element);
  mutation?.observe(element, { characterData: true, childList: true, subtree: true });
  update();

  return () => {
    element.removeEventListener('scroll', update);
    resize?.disconnect();
    mutation?.disconnect();
    element.removeAttribute('data-scrollable');
  };
}
