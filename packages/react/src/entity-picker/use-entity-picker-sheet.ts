import { createDismissableLayer } from '@slotted/core/dismissable-layer';
import type { PresenceHandle } from '@slotted/core/presence';
import { controlLabel } from '@slotted/core/text';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

import { useSheet } from '../sheet/use-sheet';

import { useEntityPicker } from './entity-picker';

/**
 * The bottom sheet of an entity picker on a phone: a modal layer over a scrim,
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
export function useEntityPickerSheet(
  layer: HTMLElement | null,
  panel: HTMLElement | null,
  list: HTMLElement | null,
  presence: RefObject<PresenceHandle | null>,
): string {
  const picker = useEntityPicker();
  const latest = useRef(picker);
  latest.current = picker;

  const { controlNode, open, sheet } = picker;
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
    const root = controlNode?.parentElement ?? null;
    const dismissable = createDismissableLayer(layer, {
      back: true,
      branches: root === null ? [] : [root],
      content: shown,
      escape: true,
      modal: true,
      outsidePress: true,
      outsidePressEvent: 'click',
      onDismiss: ({ reason, source }) => {
        byKey = reason === 'escape';
        latest.current.setOpen(false, reason === 'escape' ? 'escape' : 'outsidePress', source);
      },
    });
    const done = (event: Event) => {
      byKey = event instanceof MouseEvent && event.detail === 0;
    };
    /* Enter on the list is a hardware key; in the search field it may be the on-screen one. */
    const enter = (event: KeyboardEvent) => {
      if (event.key === 'Enter' && event.target === list) byKey = true;
    };
    shown.addEventListener('click', done, true);
    shown.addEventListener('keydown', enter, true);

    return () => {
      shown.removeEventListener('click', done, true);
      shown.removeEventListener('keydown', enter, true);
      /* The layer first: focus given back to an `inert` field is refused. */
      dismissable.destroy();
      /* The sheet left without a choice: the field shows the chosen name again, as on a blur. */
      latest.current.settle();
      if (byKey) latest.current.inputNode?.focus({ preventScroll: true });
    };
  }, [controlNode, layer, list, shown]);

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
