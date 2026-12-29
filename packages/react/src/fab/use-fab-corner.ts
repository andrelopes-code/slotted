import { createFab } from '@slotted/core/fab';
import { useEffect } from 'react';

import { resolveScroller } from './fab-context';
import type { FabPosition, FabProps } from './fab.types';

interface FabCornerOptions {
  readonly foldOnScroll: boolean;
  readonly hideOnScroll: boolean;
  readonly position: FabPosition;
  readonly revealDelay: number;
  readonly root: HTMLElement | null;
  readonly scroller: FabProps['scroller'];
}

/** Folds, leaves and rises with what happens around the button, and publishes the room it takes. */
export function useFabCorner({
  foldOnScroll,
  hideOnScroll,
  position,
  revealDelay,
  root,
  scroller,
}: FabCornerOptions): void {
  useEffect(() => {
    if (root === null) return undefined;

    return createFab({
      foldOnScroll,
      hideOnScroll,
      revealDelay,
      root,
      scroller: resolveScroller(scroller),
    }).destroy;
  }, [foldOnScroll, hideOnScroll, position, revealDelay, root, scroller]);
}
