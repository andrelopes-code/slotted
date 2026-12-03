import { createDismissableLayer } from '@slotted/core/dismissable-layer';
import type { PresenceHandle } from '@slotted/core/presence';
import { controlLabel } from '@slotted/core/text';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

import { useSheet } from '../sheet/use-sheet';

export interface CascaderSheetInput {
  readonly frame: HTMLElement | null;
  readonly layer: HTMLElement | null;
  readonly open: boolean;
  readonly panel: HTMLElement | null;
  readonly presence: RefObject<PresenceHandle | null>;
  readonly sheet: boolean;
  readonly trigger: HTMLElement | null;
  /** Escape clears a query before it closes, as the anchored layer does. Returns whether it did. */
  readonly clearQuery: (source: unknown) => boolean;
  readonly close: (reason: 'escape' | 'outsidePress' | 'pointer', source: unknown) => void;
}

/**
 * The bottom sheet of a cascader on a phone: a modal layer over a scrim, with
 * focus on the tree it holds and given back to the trigger as it closes. It
 * moves as every sheet does (`useSheet`), the panel and its tree one scroll
 * with the layer.
 *
 * Answers the words that head it: the label of the control, as a reader hears
 * it.
 */
export function useCascaderSheet(input: CascaderSheetInput): string {
  const latest = useRef(input);
  latest.current = input;

  const { frame, layer, open, panel, presence, sheet } = input;
  const shown = sheet && open ? panel : null;
  const [heading, setHeading] = useState('');

  /* No positioner places a sheet, so nothing else writes the open state. */
  useLayoutEffect(() => {
    if (layer === null || shown === null) return;

    layer.setAttribute('data-open', '');
    setHeading(controlLabel(latest.current.trigger));

    return () => layer.removeAttribute('data-open');
  }, [layer, shown]);

  useEffect(() => {
    if (layer === null || shown === null) return;

    const dismissable = createDismissableLayer(layer, {
      back: true,
      branches: frame === null ? [] : [frame],
      content: shown,
      escape: true,
      modal: true,
      outsidePress: true,
      outsidePressEvent: 'click',
      onDismiss: ({ reason, source }) => {
        if (reason === 'escape' && latest.current.clearQuery(source)) return;

        latest.current.close(reason === 'outsidePress' ? 'outsidePress' : 'escape', source);
      },
    });

    return () => {
      /* The layer first: focus given back to an `inert` trigger is refused. */
      dismissable.destroy();
      latest.current.trigger?.focus({ preventScroll: true });
    };
  }, [frame, layer, shown]);

  /* The tree holds focus and names the active node, as the trigger does anchored. */
  useEffect(() => {
    if (shown === null) return;

    shown.querySelector<HTMLElement>("[role='tree']")?.focus({ preventScroll: true });
  }, [shown]);

  useSheet({
    enabled: sheet,
    layer,
    onClose: () => latest.current.close('pointer', null),
    onHidden: () => presence.current?.finish(),
    open,
    panel: sheet ? panel : null,
  });

  return heading;
}
