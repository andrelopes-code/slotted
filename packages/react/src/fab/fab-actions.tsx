import { definedProps, keyedProps } from '@slotted/core/selector-key';
import { useEffect, useImperativeHandle, useState } from 'react';
import type { MouseEvent } from 'react';

import { useFab } from './fab-context';
import { FabElement } from './fab-element';
import type { FabActionProps, FabActionsProps, FabButtonRootProps } from './fab.types';

/**
 * Two to six actions that open from the button beside it, each a `FabAction`.
 * They open away from the edge the button stands at, unless `direction` says
 * another way.
 */
export function FabActions({
  children,
  closeOnSelect = true,
  direction,
  id,
  scrim = false,
  ...nativeProps
}: FabActionsProps) {
  const { actionsId, open, placement, register } = useFab();

  const listId = id ?? actionsId;
  const side = direction ?? (placement.startsWith('top') ? 'down' : 'up');

  useEffect(() => {
    register({ closeOnSelect, id: listId, scrim });

    return () => register(null);
  }, [closeOnSelect, listId, register, scrim]);

  return (
    <div
      tabIndex={-1}
      {...keyedProps({
        ...nativeProps,
        'aria-orientation':
          side === 'up' || side === 'down' ? ('vertical' as const) : ('horizontal' as const),
        'data-direction': side,
        'data-open': open ? '' : undefined,
        'data-part': 'actions',
        id: listId,
        role: 'menu',
      })}
    >
      {children}
    </div>
  );
}

/**
 * One of the actions: its icon in a circle and its label on a tag beside it.
 * With an address, it is a link.
 */
export function FabAction({
  children,
  disabled = false,
  href,
  onClick,
  ref,
  render,
  ...nativeProps
}: FabActionProps) {
  const { actions, request } = useFab();
  const [action, setAction] = useState<HTMLElement | null>(null);

  useImperativeHandle(ref, () => action as HTMLElement, [action]);

  function handleClick(event: MouseEvent<HTMLElement>) {
    if (disabled) {
      event.preventDefault();

      return;
    }

    onClick?.(event);
    if (event.defaultPrevented || actions?.closeOnSelect === false) return;

    request(false, 'select', event.nativeEvent);
  }

  const props = definedProps(
    keyedProps({
      ...nativeProps,
      'aria-disabled': disabled ? ('true' as const) : undefined,
      children,
      'data-disabled': disabled ? '' : undefined,
      'data-part': 'action',
      href,
      onClick: handleClick,
      ref: setAction,
      role: 'menuitem',
      tabIndex: -1,
    }),
  ) as FabButtonRootProps;

  return <FabElement {...props} render={render} />;
}
