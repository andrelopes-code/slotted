/**
 * The nearest ancestor that scrolls along the block axis, or `null` for the
 * viewport. `overflow-y: overlay` is the legacy WebKit spelling of `auto`.
 */
export function findScrollParent(element: HTMLElement): HTMLElement | null {
  const view = element.ownerDocument.defaultView;
  if (view === null) return null;
  let node = element.parentElement;
  while (node !== null && node !== element.ownerDocument.body) {
    const overflow = view.getComputedStyle(node).overflowY;
    if (overflow === 'auto' || overflow === 'scroll' || overflow === 'overlay') return node;
    node = node.parentElement;
  }
  return null;
}
