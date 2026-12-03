import { useEffect, useState } from 'react';
import type { FocusEvent, PointerEvent } from 'react';

import type { ToastContent, ToastStore } from './toast.types';

interface Reach {
  /** A mouse or a pen over the region. */
  hover: boolean;
  /** A finger on it. */
  touch: boolean;
  /** Focus inside it. */
  focus: boolean;
}

interface ReachHandlers {
  onFocus?: ((event: FocusEvent<HTMLElement>) => void) | undefined;
  onBlur?: ((event: FocusEvent<HTMLElement>) => void) | undefined;
  onPointerEnter?: ((event: PointerEvent<HTMLElement>) => void) | undefined;
  onPointerLeave?: ((event: PointerEvent<HTMLElement>) => void) | undefined;
}

/**
 * The reader's hand and keyboard in the region: the two pause conditions the
 * store cannot see for itself. The third — a hidden document — is the
 * store's own, because the Page Visibility API is not something two bindings
 * should each listen to.
 *
 * Each of the three holds the clock. A finger does not open the pile: it is on
 * the message to swipe it, and a pile that opened under it moved every other
 * message while one was being thrown. A tap focuses the message, and focus
 * opens it.
 */
export function useToastReach(
  store: ToastStore<ToastContent>,
  paused: boolean,
  handlers: ReachHandlers,
) {
  const [reach, setReach] = useState<Reach>({ hover: false, touch: false, focus: false });

  useEffect(() => {
    store.setInteracting(reach.hover || reach.touch || reach.focus);
  }, [store, reach]);

  const expanded = paused && (reach.hover || reach.focus || !reach.touch);

  return {
    expanded,
    onFocus: (event: FocusEvent<HTMLElement>) => {
      handlers.onFocus?.(event);
      setReach((current) => ({ ...current, focus: true }));
    },
    onBlur: (event: FocusEvent<HTMLElement>) => {
      handlers.onBlur?.(event);
      const next = event.relatedTarget;
      if (next !== null && event.currentTarget.contains(next)) return;
      setReach((current) => ({ ...current, focus: false }));
    },
    onPointerEnter: (event: PointerEvent<HTMLElement>) => {
      handlers.onPointerEnter?.(event);
      const key = event.pointerType === 'touch' ? 'touch' : 'hover';
      setReach((current) => ({ ...current, [key]: true }));
    },
    onPointerLeave: (event: PointerEvent<HTMLElement>) => {
      handlers.onPointerLeave?.(event);
      const key = event.pointerType === 'touch' ? 'touch' : 'hover';
      setReach((current) => ({ ...current, [key]: false }));
    },
  };
}
