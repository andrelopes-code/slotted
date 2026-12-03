import { createDismissableLayer } from '@slotted/core/dismissable-layer';
import type { PresenceHandle } from '@slotted/core/presence';
import { controlLabel } from '@slotted/core/text';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

import { useSheet } from '../sheet/use-sheet';

import { useMultiSelect } from './multi-select';

/**
 * The bottom sheet of a multi-select on a phone: a modal layer over a scrim,
 * with focus on the listbox it holds, so the on-screen keyboard stays down
 * until the reader touches the search field. It moves as every sheet does
 * (`useSheet`), its panel and its list one scroll with the layer.
 *
 * Focus goes back to the control's field after a key closed the sheet. After
 * a touch it goes nowhere: a field focused under a finger raises the keyboard
 * the sheet kept down.
 *
 * Answers the words that head it: the label of the control.
 */
export function useMultiSelectSheet(
  layer: HTMLElement | null,
  panel: HTMLElement | null,
  list: HTMLElement | null,
  presence: RefObject<PresenceHandle | null>,
): string {
  const multiSelect = useMultiSelect();
  const latest = useRef(multiSelect);
  latest.current = multiSelect;

  const { closeOnEscape, closeOnOutsidePress, inputNode, open, sheet } = multiSelect;
  const shown = sheet && open ? panel : null;
  const [heading, setHeading] = useState('');

  /* No positioner places a sheet, so nothing else writes the open state. */
  useLayoutEffect(() => {
    if (layer === null || shown === null) return;

    layer.setAttribute('data-open', '');
    setHeading(controlLabel(latest.current.inputNode));

    return () => layer.removeAttribute('data-open');
  }, [layer, shown]);

  useEffect(() => {
    if (layer === null || shown === null) return;

    let byKey = false;
    const root = inputNode?.closest<HTMLElement>("[data-part='root']") ?? null;
    const dismissable = createDismissableLayer(layer, {
      back: true,
      branches: root === null ? [] : [root],
      content: shown,
      escape: closeOnEscape,
      modal: true,
      outsidePress: closeOnOutsidePress,
      outsidePressEvent: 'click',
      onDismiss: ({ reason, source }) => {
        byKey = reason === 'escape';
        latest.current.setOpen(
          false,
          reason === 'outsidePress' ? 'outsidePress' : 'escape',
          source,
        );
      },
    });
    const done = (event: Event) => {
      byKey = event instanceof MouseEvent && event.detail === 0;
    };
    shown.addEventListener('click', done, true);

    return () => {
      shown.removeEventListener('click', done, true);
      /* The layer first: focus given back to an `inert` field is refused. */
      dismissable.destroy();
      if (byKey) latest.current.inputNode?.focus({ preventScroll: true });
    };
  }, [closeOnEscape, closeOnOutsidePress, inputNode, layer, shown]);

  /* The list holds focus and names the highlighted option, as the field does anchored. */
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
    panel: sheet ? panel : null,
  });

  return heading;
}
