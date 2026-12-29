/**
 * The toasts that stand at the bottom of the screen, for what else stands
 * there: a floating button rises over them, and has to know how far before it
 * moves. The region is measured by `observeToastPile`; this says who is there.
 */

export interface ToastFoot {
  /** The region's own edges across the screen, in pixels of the viewport. */
  readonly left: number;
  readonly right: number;
  /** Where the front of the pile ends, in pixels from the top of the viewport. */
  readonly top: number;
}

const heights = new Map<HTMLElement, number>();
const listeners = new Set<() => void>();
let told = true;

/** Says how tall the pile of `region` is seen, or that it is gone with `null`. */
export function standAtFoot(region: HTMLElement, height: number | null): void {
  if (!(region.getAttribute('data-placement') ?? '').startsWith('bottom')) return;
  if ((heights.get(region) ?? null) === height) return;

  if (height === null) heights.delete(region);
  else heights.set(region, height);
  tell();
}

/** Every pile at the bottom of the screen that holds a message now. */
export function toastFeet(): ToastFoot[] {
  return [...heights]
    .filter(([region, height]) => height > 0 && region.isConnected)
    .map(([region, height]) => {
      const { bottom, left, right } = region.getBoundingClientRect();

      return { left, right, top: bottom - height };
    });
}

/** Calls `listener` when a pile at the bottom grows, shrinks, arrives or leaves. */
export function observeToastFeet(listener: () => void): () => void {
  listeners.add(listener);

  return () => {
    listeners.delete(listener);
  };
}

/** Once for a pile that is taken apart and measured again in one go. */
function tell(): void {
  if (!told) return;

  told = false;
  queueMicrotask(() => {
    told = true;
    for (const listener of [...listeners]) listener();
  });
}
