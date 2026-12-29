import '@slotted/styles/fab/fab.css';

import { fabMessages } from '@slotted/core/i18n';
import { keyedProps } from '@slotted/core/selector-key';
import { useImperativeHandle, useMemo, useState } from 'react';

import { useMessages } from '../i18n';
import { FabContext } from './fab-context';
import { useFabDefaults } from './fab-defaults';
import type { FabProps } from './fab.types';
import { useFabActions } from './use-fab-actions';
import { useFabCorner } from './use-fab-corner';
import { useFabOpen } from './use-fab-open';
import { useFabPlacement } from './use-fab-placement';

/**
 * The screen's main action, floating in a corner over the content. It holds
 * one `FabButton`, with `FabActions` when the action has kinds, a `FabGroup`
 * of a few, or a `FabBackToTop`. It takes no room in the page: what scrolls
 * under it reads `--slotted-fab-clearance` for the room it needs at its end.
 */
export function Fab({
  children,
  defaultOpen,
  defaultPlacement,
  extended,
  haptics,
  hideOnScroll,
  messages,
  movable = false,
  onOpenChange,
  onPlacementChange,
  open,
  openOnHover = false,
  placement,
  position,
  ref,
  revealDelay = 600,
  scroller,
  shape,
  size,
  tone,
  visible = true,
  ...nativeProps
}: FabProps) {
  const defaults = useFabDefaults();
  const t = useMessages(fabMessages, messages);
  const [root, setRoot] = useState<HTMLElement | null>(null);
  const { actions, actionsId, register } = useFabActions(children);

  const ticks = haptics ?? defaults.haptics;
  const folding = extended ?? defaults.extended;
  const held = position ?? defaults.position;

  const place = useFabPlacement({
    haptics: ticks,
    initial: defaultPlacement ?? defaults.placement,
    movable,
    onPlacementChange,
    placement,
    root,
  });
  const menu = useFabOpen({
    actions,
    defaultOpen,
    haptics: ticks,
    onOpenChange,
    open,
    openOnHover,
    root,
  });
  useFabCorner({
    foldOnScroll: folding === 'auto',
    hideOnScroll: hideOnScroll ?? defaults.hideOnScroll,
    position: held,
    revealDelay,
    root,
    scroller,
  });
  useImperativeHandle(ref, () => root as HTMLDivElement, [root]);

  const context = useMemo(
    () => ({
      actions,
      actionsId,
      haptics: ticks,
      openOnHover,
      placement: place,
      register,
      scroller,
      t,
      ...menu,
    }),
    [actions, actionsId, menu, openOnHover, place, register, scroller, t, ticks],
  );

  return (
    <FabContext value={context}>
      <div
        {...keyedProps({
          ...nativeProps,
          'data-extended': String(folding),
          'data-hidden': visible ? undefined : '',
          'data-movable': movable ? '' : undefined,
          'data-open': menu.open ? '' : undefined,
          'data-part': 'root',
          'data-placement': place,
          'data-position': held,
          'data-shape': shape ?? defaults.shape,
          'data-size': size ?? defaults.size,
          'data-tone': tone ?? defaults.tone,
          'data-ui': 'fab',
        })}
        ref={setRoot}
      >
        {actions?.scrim === true && <div data-part="scrim" data-part-scrim="" />}

        <div data-part="stack" data-part-stack="">
          {children}
        </div>
      </div>
    </FabContext>
  );
}
