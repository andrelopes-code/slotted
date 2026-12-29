import { fabClearance, observeFabClearance } from '@slotted/core/fab';
import { useSyncExternalStore } from 'react';

/**
 * The room the floating buttons on the page take at the bottom, in pixels: 0
 * with none, and in a server render. For a list that lays its rows out by
 * script; a list in CSS ends with `padding-block-end: var(--slotted-fab-clearance)`.
 */
export function useFabClearance(): number {
  return useSyncExternalStore(observeFabClearance, fabClearance, nothing);
}

function nothing() {
  return 0;
}
