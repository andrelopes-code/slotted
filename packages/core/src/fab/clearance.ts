/**
 * The room a floating button takes at the bottom of what scrolls, as a number:
 * the stylesheet reads `--slotted-fab-clearance`, and a list that lays its rows
 * out by script reads this.
 */

const rooms = new Map<HTMLElement, number>();
const listeners = new Set<() => void>();

/** Says how much room the button of `root` takes, or that it takes none with `null`. */
export function claimFabClearance(root: HTMLElement, pixels: number | null): void {
  const before = fabClearance();
  if (pixels === null) rooms.delete(root);
  else rooms.set(root, pixels);
  if (fabClearance() === before) return;

  for (const listener of [...listeners]) listener();
}

/** The room the buttons on the page take at the bottom, in pixels: 0 with none. */
export function fabClearance(): number {
  return Math.max(0, ...rooms.values());
}

/** Calls `listener` when the room changes. */
export function observeFabClearance(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}
