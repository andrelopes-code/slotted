import { keyedProps } from '@slotted/core/selector-key';
import { createControllable } from '@slotted/core/state';
import type { ChangeReason } from '@slotted/core/state';
import { createSwipeReveal } from '@slotted/core/swipe';
import type { SwipeRevealHandle } from '@slotted/core/swipe';
import { useEffect, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';

import { checkSwipeAlternative } from './list-item-nesting';
import type {
  ListItemSwipeActionProps,
  ListItemSwipeProps,
  ListItemSwipeRequest,
} from './list-item.types';

const useIsomorphicLayoutEffect = typeof document === 'undefined' ? useEffect : useLayoutEffect;

/**
 * The actions a finger pulls out from an edge of the row, one strip per side.
 * It is a direct child of the row, after its other parts. A swipe is a
 * shortcut: the row offers the same actions in `ListItemActions`.
 */
export function ListItemSwipe({
  defaultOpen = false,
  fullSwipe = false,
  onOpenChange,
  open,
  ref,
  side = 'end',
  ...nativeProps
}: ListItemSwipeProps) {
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const panel = useRef<HTMLDivElement>(null);
  const engine = useRef<SwipeRevealHandle>(null);
  const latest = useRef({ fullSwipe, open: false, request });

  const isOpen = open ?? ownOpen;

  useImperativeHandle(ref, () => panel.current as HTMLDivElement, []);

  useIsomorphicLayoutEffect(() => {
    latest.current = { fullSwipe, open: isOpen, request };
    engine.current?.sync(isOpen);
  });

  useIsomorphicLayoutEffect(() => {
    const row = panel.current?.closest<HTMLElement>('[data-ui="list-item"]');
    if (panel.current === null || row === null || row === undefined) return undefined;

    checkSwipeAlternative(row);
    engine.current = createSwipeReveal({
      row,
      panel: panel.current,
      side,
      open: latest.current.open,
      fullSwipe: () => latest.current.fullSwipe,
      request: (next, reason, source) => latest.current.request(next, reason, source),
    });

    return () => {
      engine.current?.destroy();
      engine.current = null;
    };
  }, [side]);

  function request(next: boolean, reason: ChangeReason, source: Event) {
    const state = createControllable<boolean>({
      controlled: open,
      initial: ownOpen,
      onRequest: (change) => onOpenChange?.(change.value, change as ListItemSwipeRequest),
    });
    if (state.request(next, reason, source)) setOwnOpen(next);
  }

  return (
    <div
      {...keyedProps({
        ...nativeProps,
        ...(isOpen ? {} : { inert: true }),
        'data-part': 'swipe',
        'data-side': side,
      })}
      ref={panel}
    />
  );
}

/** One action of the strip. `onClick` is its one handler, for a press and for a full swipe. */
export function ListItemSwipeAction({
  removes = false,
  tone = 'secondary',
  type = 'button',
  ...nativeProps
}: ListItemSwipeActionProps) {
  return (
    <button
      {...keyedProps({
        ...nativeProps,
        ...(removes ? { 'data-removes': '' } : {}),
        'data-part': 'swipe-action',
        'data-tone': tone,
      })}
      type={type}
    />
  );
}
