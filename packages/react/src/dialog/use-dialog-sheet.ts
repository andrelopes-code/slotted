import { useRef } from 'react';

import { useSheet } from '../sheet/use-sheet';
import { useDialog } from './dialog';

/**
 * The bottom sheet of `presentation="auto"` on a phone. The viewport is the
 * sheet's panel: it rises as the dialog opens and falls as it closes, the
 * content scrolls with the layer in one scroll, as a drawer's does, and a hand
 * that lets it go past the threshold closes the dialog with `pointer`.
 */
export function useDialogSheet(layer: HTMLElement | null, viewport: HTMLElement | null) {
  const dialog = useDialog();
  const latest = useRef(dialog);
  latest.current = dialog;

  useSheet({
    enabled: dialog.sheet,
    layer,
    onClose: () => latest.current.close('pointer', undefined, null),
    onHidden: () => latest.current.settle(),
    open: dialog.open,
    panel: dialog.sheet ? viewport : null,
  });
}
