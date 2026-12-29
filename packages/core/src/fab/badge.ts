/**
 * Tells a new item once: `data-pulse` turns each time the number in `badge`
 * grows, and the stylesheet plays one light on each turn. A number that
 * shrinks, because something was read, is no news.
 */
export function observeFabBadge(badge: HTMLElement): () => void {
  let count = read(badge);
  const changes = new MutationObserver(() => {
    const next = read(badge);
    if (next > count) {
      badge.setAttribute('data-pulse', badge.getAttribute('data-pulse') === 'odd' ? 'even' : 'odd');
    }
    count = next;
  });
  changes.observe(badge, { characterData: true, childList: true, subtree: true });

  return () => changes.disconnect();
}

/** A dot has no number: its arrival is what is new. A count of nought may stand there undrawn. */
function read(badge: HTMLElement): number {
  const digits = (badge.textContent ?? '').replace(/\D/g, '');
  if (digits !== '') return Number(digits);

  const mark = badge.firstElementChild as HTMLElement | null;

  return mark === null || mark.style.display === 'none' ? 0 : 1;
}
