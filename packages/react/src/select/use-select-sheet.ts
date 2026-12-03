import { createDismissableLayer } from '@slotted/core/dismissable-layer';
import type { PresenceHandle } from '@slotted/core/presence';
import { controlLabel } from '@slotted/core/text';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

import { useSheet } from '../sheet/use-sheet';

import { useSelect } from './select';

/**
 * The bottom sheet of a select on a phone: a modal layer over a scrim, with
 * focus on the list it holds and given back to the trigger as it closes. It
 * moves as every sheet does (`useSheet`), and the panel and its list are one
 * scroll, the drawer's and the dialog's: a touch that scrolls the list back to
 * its top goes on moving the sheet down.
 * Answers the words that head it: the label of the control, as a reader
 * hears it.
 */
export function useSelectSheet(
  layer: HTMLElement | null,
  surface: HTMLElement | null,
  list: HTMLElement | null,
  presence: RefObject<PresenceHandle | null>,
): string {
  const select = useSelect();
  const latest = useRef(select);
  latest.current = select;

  const { closeOnEscape, closeOnOutsidePress, open, sheet, triggerNode } = select;
  const shown = sheet && open ? surface : null;
  const [heading, setHeading] = useState('');

  /* No positioner places a sheet, so nothing else writes the open state. */
  useLayoutEffect(() => {
    if (layer === null || shown === null) return;

    layer.setAttribute('data-open', '');
    setHeading(controlLabel(latest.current.triggerNode));

    return () => layer.removeAttribute('data-open');
  }, [layer, shown]);

  useEffect(() => {
    if (layer === null || shown === null) return;

    const dismissable = createDismissableLayer(layer, {
      back: true,
      branches: triggerNode === null ? [] : [triggerNode],
      content: shown,
      escape: closeOnEscape,
      modal: true,
      outsidePress: closeOnOutsidePress,
      outsidePressEvent: 'click',
      onDismiss: ({ reason, source }) => {
        latest.current.setOpen(
          false,
          reason === 'outsidePress' ? 'outsidePress' : 'escape',
          source,
        );
      },
    });

    return () => {
      /* The layer first: focus given back to an `inert` trigger is refused. */
      dismissable.destroy();
      latest.current.triggerNode?.focus({ preventScroll: true });
    };
  }, [closeOnEscape, closeOnOutsidePress, layer, shown, triggerNode]);

  /* The list holds focus and names the highlighted option, as the trigger does anchored. */
  useEffect(() => {
    if (shown === null || list === null) return;

    list.focus({ preventScroll: true });
  }, [list, shown]);

  useSheet({
    enabled: sheet,
    layer,
    onClose: () => latest.current.setOpen(false, 'pointer', null),
    onHidden: () => presence.current?.finish(),
    open,
    panel: sheet ? surface : null,
  });

  return heading;
}
