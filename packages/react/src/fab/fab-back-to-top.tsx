import { createBackToTop, observeFabPress } from '@slotted/core/fab';
import type { BackToTopHandle } from '@slotted/core/fab';
import { definedProps, keyedProps } from '@slotted/core/selector-key';
import { useEffect, useImperativeHandle, useRef, useState } from 'react';
import type { MouseEvent } from 'react';

import { Glyph, Icon } from '../icon';
import { resolveScroller, useFab } from './fab-context';
import { FabHint } from './fab-hint';
import { FabRing } from './fab-ring';
import type { FabBackToTopProps, FabButtonRootProps } from './fab.types';

/**
 * Takes the reader to the top of what they scrolled. It comes once they are
 * far from it, and its outline says how much was read. Alone in a `Fab` it
 * stands in the corner; beside a `FabButton` it stands over it.
 */
export function FabBackToTop({
  children,
  onClick,
  ref,
  threshold = 120,
  ...nativeProps
}: FabBackToTopProps) {
  const { placement, scroller, t } = useFab();
  const [button, setButton] = useState<HTMLElement | null>(null);
  const handle = useRef<BackToTopHandle | null>(null);

  useImperativeHandle(ref, () => button as HTMLButtonElement, [button]);
  useEffect(() => (button === null ? undefined : observeFabPress(button)), [button]);
  useEffect(() => {
    if (button === null) return undefined;

    const top = createBackToTop({ button, scroller: resolveScroller(scroller), threshold });
    handle.current = top;

    return top.destroy;
  }, [button, scroller, threshold]);

  function handleClick(event: MouseEvent<HTMLElement>) {
    onClick?.(event as MouseEvent<HTMLButtonElement>);
    if (!event.defaultPrevented) handle.current?.go();
  }

  const trigger = definedProps(
    keyedProps({
      'aria-label': t('backToTop'),
      ...nativeProps,
      children: (
        <>
          <FabRing />
          <span aria-hidden="true" data-part="icon" data-part-icon="">
            {children ?? (
              <Icon>
                <Glyph name="arrow-up" />
              </Icon>
            )}
          </span>
        </>
      ),
      'data-part': 'back-to-top',
      onClick: handleClick,
      ref: setButton,
    }),
  ) as FabButtonRootProps;

  return <FabHint placement={placement} trigger={trigger} />;
}
