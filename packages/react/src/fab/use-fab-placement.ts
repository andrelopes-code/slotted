import { createFabMove, tick } from '@slotted/core/fab';
import type { FabPlacement } from '@slotted/core/fab';
import { createControllable } from '@slotted/core/state';
import { useEffect, useRef, useState } from 'react';

import type { FabPlacementReason, FabProps } from './fab.types';

interface FabPlacementOptions {
  readonly haptics: boolean;
  readonly initial: FabPlacement;
  readonly movable: boolean;
  readonly onPlacementChange: FabProps['onPlacementChange'];
  readonly placement: FabPlacement | undefined;
  readonly root: HTMLElement | null;
}

/** Where the button stands, and the drag and the arrow keys that ask for another place. */
export function useFabPlacement({
  haptics,
  initial,
  movable,
  onPlacementChange,
  placement,
  root,
}: FabPlacementOptions): FabPlacement {
  const [ownPlacement, setOwnPlacement] = useState(initial);
  const latest = useRef(move);
  latest.current = move;

  useEffect(() => {
    const stack = root?.querySelector<HTMLElement>(':scope > [data-part="stack"]');
    if (!movable || root === null || stack == null) return undefined;

    return createFabMove({
      onLand: haptics ? tick : undefined,
      onMove: (next, reason, source) => latest.current(next, reason, source),
      root,
      stack,
    }).destroy;
  }, [haptics, movable, root]);

  function move(next: FabPlacement, reason: FabPlacementReason, source: Event) {
    const state = createControllable<FabPlacement>({
      controlled: placement,
      initial: ownPlacement,
      onRequest: (request) => onPlacementChange?.(request.value, request),
    });
    if (state.request(next, reason, source)) setOwnPlacement(next);
  }

  return placement ?? ownPlacement;
}
