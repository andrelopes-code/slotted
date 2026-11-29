/**
 * The room the first chip of a collapsing row is counted at: its own width,
 * or less when its label is long, down to three characters of that label and
 * the rest of the chip. A chip row hides what does not fit and counts it in a
 * last chip, and a first chip as wide as the lane left room for nothing: the
 * control showed the count alone. Counted at its floor, the first chip stays
 * and gives way, cut by its own ellipsis, while the count stands beside it.
 *
 * Read from the chip itself, so a theme's type and a chip's remove control
 * are what the floor is made of. Every other chip is measured as drawn.
 */
export function leadChipRoom(unit: HTMLElement): number | undefined {
  if (unit.previousElementSibling !== null) return undefined;

  const label = unit.querySelector<HTMLElement>('[data-part-label]');
  if (label === null) return undefined;

  const chip = unit.getBoundingClientRect().width;
  const rest = chip - label.clientWidth;
  const probe = unit.ownerDocument.createElement('span');
  probe.style.cssText = 'display:inline-block;inline-size:3ch;block-size:0;';
  label.append(probe);
  const threeCh = probe.getBoundingClientRect().width;
  probe.remove();

  return rest + Math.min(label.scrollWidth, threeCh);
}
