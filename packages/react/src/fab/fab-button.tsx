import { observeFabPress } from '@slotted/core/fab';
import type { FabMenuEntry } from '@slotted/core/fab';
import { pressedByTouch } from '@slotted/core/focus';
import { ariaShortcut } from '@slotted/core/keys';
import { definedProps, keyedProps } from '@slotted/core/selector-key';
import { useEffect, useId, useImperativeHandle, useMemo, useState } from 'react';
import type { CSSProperties, KeyboardEvent, MouseEvent } from 'react';

import { useResolvedPlatform } from '../kbd/kbd-defaults';
import { reportFab } from './fab-checks';
import { FabFacesContext, useFab } from './fab-context';
import type { FabFace } from './fab-context';
import { FabElement } from './fab-element';
import { FabHint } from './fab-hint';
import { FabRing } from './fab-ring';
import type { FabButtonProps, FabButtonRootProps } from './fab.types';
import { useFabStatus } from './use-fab-status';

/**
 * The action, or what opens the actions when `FabActions` stands beside it: a
 * button, a link where it has an address, or the router's own link through
 * `render`. Its `FabLabel` is its name, seen or folded away.
 */
export function FabButton({
  children,
  disabled = false,
  href,
  id,
  loading = false,
  onClick,
  onComplete,
  onKeyDown,
  progress,
  ref,
  render,
  shortcut,
  style,
  tooltip = true,
  ...nativeProps
}: FabButtonProps) {
  const fab = useFab();
  const ownId = useId();
  const platform = useResolvedPlatform(undefined);
  const [button, setButton] = useState<HTMLElement | null>(null);
  const { busy, complete, percent } = useFabStatus({ loading, onComplete, progress });

  const hasActions = fab.actions !== null;
  const [waited, setWaited] = useState({ loading: false, progress: false });
  const shown = faceOf({ complete, loading, open: fab.open });
  const faces = useMemo(
    () => ({
      faces: [hasActions && 'cross', waited.progress && 'check', waited.loading && 'wait'].filter(
        (face): face is FabFace => face !== false,
      ),
      shown,
    }),
    [hasActions, shown, waited],
  );

  /* Once drawn, a loader and a check stay: what is taken away at once has no way out. */
  if ((loading && !waited.loading) || (progress != null && !waited.progress)) {
    setWaited({
      loading: loading || waited.loading,
      progress: progress != null || waited.progress,
    });
  }

  useImperativeHandle(ref, () => button as HTMLElement, [button]);
  useEffect(() => (button === null ? undefined : observeFabPress(button)), [button]);
  useEffect(() => {
    reportFab(
      button !== null && !isNamed(button),
      'FabButton needs a FabLabel, or an aria-label where it has only an icon',
    );
  }, [button]);

  function handleClick(event: MouseEvent<HTMLElement>) {
    if (disabled || busy) {
      event.preventDefault();

      return;
    }

    onClick?.(event);
    if (event.defaultPrevented || !hasActions || heldByMouse(event)) return;

    fab.request(!fab.open, reasonOf(event), event.nativeEvent, entryOf(event));
  }

  /** The mouse that opened the actions by passing presses what is already open. */
  function heldByMouse(event: MouseEvent) {
    return fab.openOnHover && fab.open && event.detail > 0 && !pressedByTouch(event.nativeEvent);
  }

  function handleKeyDown(event: KeyboardEvent<HTMLElement>) {
    (onKeyDown as ((event: KeyboardEvent<HTMLElement>) => void) | undefined)?.(event);
    const entry = OPENING_KEYS[event.key];
    if (entry === undefined || event.defaultPrevented || !hasActions || disabled || busy) return;

    event.preventDefault();
    fab.request(true, 'keyboard', event.nativeEvent, entry);
  }

  const trigger = definedProps(
    keyedProps({
      ...nativeProps,
      'aria-busy': busy && !complete ? true : undefined,
      'aria-controls': fab.actions?.id,
      'aria-disabled': disabled || busy ? ('true' as const) : undefined,
      'aria-expanded': hasActions ? fab.open : undefined,
      'aria-haspopup': hasActions ? ('menu' as const) : undefined,
      'aria-keyshortcuts': shortcut === undefined ? undefined : ariaShortcut(shortcut, platform),
      children: (
        <FabFacesContext value={faces}>
          {percent !== null && <FabRing live />}
          {children}
        </FabFacesContext>
      ),
      'data-complete': complete ? '' : undefined,
      'data-disabled': disabled ? '' : undefined,
      'data-loading': busy ? '' : undefined,
      'data-part': 'button',
      href,
      id: id ?? ownId,
      onClick: handleClick,
      onKeyDown: handleKeyDown,
      ref: setButton,
      style:
        percent === null
          ? style
          : ({ ...style, '--slotted-fab-progress': percent } as CSSProperties),
    }),
  ) as FabButtonRootProps;

  if (!tooltip) return <FabElement {...trigger} render={render} />;

  return (
    <FabHint placement={fab.placement} render={render} shortcut={shortcut} trigger={trigger} />
  );
}

const OPENING_KEYS: Readonly<Record<string, FabMenuEntry>> = {
  ArrowDown: 'first',
  ArrowUp: 'last',
};

/** A progress is drawn on the outline, so the mark stays and says what is being done. */
function faceOf({
  complete,
  loading,
  open,
}: Record<'complete' | 'loading' | 'open', boolean>): FabFace {
  if (complete) return 'check';
  if (loading) return 'wait';

  return open ? 'cross' : 'mark';
}

/** A click the keyboard makes reports no detail; a pointer's reports the count. */
function reasonOf(event: MouseEvent) {
  return event.detail === 0 ? ('keyboard' as const) : ('pointer' as const);
}

function entryOf(event: MouseEvent): FabMenuEntry {
  return pressedByTouch(event.nativeEvent) ? 'menu' : 'first';
}

function isNamed(button: HTMLElement): boolean {
  return (
    button.hasAttribute('aria-label') ||
    button.hasAttribute('aria-labelledby') ||
    (button.textContent ?? '').trim() !== ''
  );
}
