import { attachToastSwipe } from '@slotted/core/toast';
import { useEffect, useRef } from 'react';

import { useToastRegion } from './toast';

/**
 * The swipe on one message. The handle reads the region on every press, so a
 * region that turns the swipe off, or moves, needs no new handle.
 */
export function useToastSwipe(node: HTMLElement | null, id: string) {
  const region = useToastRegion();
  const latest = useRef(region);
  latest.current = region;

  useEffect(() => {
    if (node === null) return;

    return attachToastSwipe(node, {
      enabled: () => latest.current.swipe,
      placement: () => latest.current.placement ?? latest.current.defaults.placement,
      threshold: () => latest.current.swipeThreshold,
      onDismiss: () => latest.current.store.dismiss(id, 'pointer'),
    });
  }, [node, id]);
}
