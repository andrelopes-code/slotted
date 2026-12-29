import type { PositionSide } from '../positioner';
import type { FabPlacement } from './move';

/**
 * What a floating button is called, where the reader cannot see it, and nothing
 * where they can: with the label out, or the actions open beside it. The words
 * are read from the button, so nobody writes them twice.
 */
export function fabHintText(button: HTMLElement): string {
  const root = button.closest<HTMLElement>('[data-ui="fab"]');
  if (root === null || root.hasAttribute('data-open')) return '';

  const label = button.querySelector<HTMLElement>(':scope > [data-part="label"]');
  if (label === null) return button.getAttribute('aria-label') ?? '';

  /* By its state and not by its width: the focus is back while the label is still on its way. */
  const { extended, folded } = root.dataset;
  const folds = extended === 'auto' && button.closest('[data-part="group"]') === null;
  if (extended !== 'false' && !(folds && folded !== undefined)) return '';

  return (label.querySelector(':scope > [data-face="label"]')?.textContent ?? '').trim();
}

/** The side of the button its hint stands at: away from the edge the button is at. */
export function fabHintSide(placement: FabPlacement): PositionSide {
  if (placement.endsWith('end')) return 'inline-start';
  if (placement.endsWith('start')) return 'inline-end';

  return placement.startsWith('top') ? 'bottom' : 'top';
}
