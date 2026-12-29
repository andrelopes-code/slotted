import { fabHintSide, fabHintText } from '@slotted/core/fab';
import type { FabPlacement } from '@slotted/core/fab';
import { useState } from 'react';
import type { ReactNode } from 'react';

import { Inline } from '../inline';
import { Shortcut } from '../kbd';
import { Tooltip, TooltipContent, TooltipLayer, TooltipTrigger } from '../tooltip';
import type { TooltipChangeRequest } from '../tooltip';
import { FabElement } from './fab-element';
import type { FabButtonRootProps } from './fab.types';

const BUTTON = '[data-part="button"], [data-part="back-to-top"]';

interface FabHintProps {
  readonly placement: FabPlacement;
  readonly render?: ((props: FabButtonRootProps) => ReactNode) | undefined;
  readonly shortcut?: string | undefined;
  /** Everything the button carries. */
  readonly trigger: FabButtonRootProps;
}

/**
 * The name of a button, for the eye, while its label is not seen. The words
 * are read from the button as the hint opens, so nobody writes them twice, and
 * the hint names nothing: the button already has them.
 */
export function FabHint({ placement, render, shortcut, trigger }: FabHintProps) {
  const [words, setWords] = useState('');

  function handleOpenChange(open: boolean, request: TooltipChangeRequest) {
    if (!open) return;

    const target = (request.source as Event | undefined)?.target as Element | null | undefined;
    const button = target?.closest<HTMLElement>(BUTTON);
    const name = button == null ? '' : fabHintText(button);
    if (name === '') request.cancel();
    else setWords(name);
  }

  return (
    <Tooltip describes="none" onOpenChange={handleOpenChange} side={fabHintSide(placement)}>
      <TooltipTrigger
        {...(trigger as object)}
        render={(props) => <FabElement {...(props as FabButtonRootProps)} render={render} />}
      />
      <TooltipLayer>
        <TooltipContent>
          <Inline gap={3} wrap="nowrap">
            {words}
            {shortcut !== undefined && <Shortcut keys={shortcut} size="sm" variant="outline" />}
          </Inline>
        </TooltipContent>
      </TooltipLayer>
    </Tooltip>
  );
}
