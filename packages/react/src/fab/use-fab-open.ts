import { createFabMenu, MOST_ACTIONS, observeFabHover, tick } from '@slotted/core/fab';
import type { FabMenuEntry } from '@slotted/core/fab';
import { createControllable } from '@slotted/core/state';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { reportFab } from './fab-checks';
import type { FabActionsEntry, FabOpenRequester } from './fab-context';
import type { FabProps } from './fab.types';

interface FabOpenOptions {
  readonly actions: FabActionsEntry | null;
  readonly defaultOpen: boolean | undefined;
  readonly haptics: boolean;
  readonly onOpenChange: FabProps['onOpenChange'];
  readonly open: boolean | undefined;
  readonly openOnHover: boolean;
  readonly root: HTMLElement | null;
}

/** Whether the actions are open, what opens and closes them, and where focus goes. */
export function useFabOpen({
  actions,
  defaultOpen = false,
  haptics,
  onOpenChange,
  open,
  openOnHover,
  root,
}: FabOpenOptions): { readonly open: boolean; readonly request: FabOpenRequester } {
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const entry = useRef<FabMenuEntry>('first');
  const isOpen = actions !== null && (open ?? ownOpen);

  const request = useCallback<FabOpenRequester>(
    (next, reason, source, target = 'first') => {
      if (next === isOpen) return;

      const state = createControllable<boolean>({
        controlled: open,
        initial: ownOpen,
        onRequest: (change) => onOpenChange?.(change.value, change),
      });
      entry.current = target;
      if (state.request(next, reason, source)) setOwnOpen(next);
      if (next && haptics && reason !== 'programmatic') tick();
    },
    [haptics, isOpen, onOpenChange, open, ownOpen],
  );
  const latest = useRef(request);
  latest.current = request;

  useEffect(() => {
    const menu = root?.querySelector<HTMLElement>('[data-part="actions"]');
    const button = root?.querySelector<HTMLElement>('[data-part="button"]');
    if (!isOpen || menu == null || button == null) return undefined;

    const count = menu.querySelectorAll('[data-part="action"]').length;
    reportFab(
      count > MOST_ACTIONS,
      `FabActions takes two to six actions and has ${count}: a longer list is navigation, and belongs to a Sheet`,
    );
    const handle = createFabMenu({
      button,
      entry: entry.current,
      menu,
      onClose: (reason, source) => latest.current(false, reason, source),
    });

    return () => {
      handle.destroy();
      if (menu.contains(menu.ownerDocument.activeElement)) button.focus({ preventScroll: true });
    };
  }, [isOpen, root]);

  useEffect(() => {
    const stack = root?.querySelector<HTMLElement>(':scope > [data-part="stack"]');
    if (!openOnHover || actions === null || stack == null) return undefined;

    return observeFabHover(stack, (next, source) => {
      latest.current(next, 'pointer', source, 'none');
    });
  }, [actions, openOnHover, root]);

  return useMemo(() => ({ open: isOpen, request }), [isOpen, request]);
}
