import { afterNextRender, DestroyRef, inject, signal } from '@angular/core';
import type { Signal } from '@angular/core';
import { fabClearance, observeFabClearance } from '@slotted/core/fab';

/**
 * The room the floating buttons on the page take at the bottom, in pixels: 0
 * with none, and in a server render. For a list that lays its rows out by
 * script; a list in CSS ends with `padding-block-end: var(--slotted-fab-clearance)`.
 */
export function injectFabClearance(): Signal<number> {
  const room = signal(0);
  const destroyRef = inject(DestroyRef);

  afterNextRender(() => {
    const read = () => room.set(fabClearance());
    read();
    destroyRef.onDestroy(observeFabClearance(read));
  });

  return room.asReadonly();
}
