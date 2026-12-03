import { observeKeyboardInset } from '@slotted/core/measure';
import { useEffect } from 'react';

/**
 * What the virtual keyboard covers, on the region (`--slotted-keyboard-inset`):
 * a message at the bottom of the screen stands above the keys, not under
 * them. A region inside a panel has no keyboard under it.
 */
export function useToastKeyboardInset(node: HTMLElement | null, attached: boolean) {
  useEffect(() => {
    if (node === null || !attached) return;

    const stop = observeKeyboardInset(node.ownerDocument.defaultView, (pixels) => {
      if (pixels === 0) node.style.removeProperty('--slotted-keyboard-inset');
      else node.style.setProperty('--slotted-keyboard-inset', `${String(pixels)}px`);
    });

    return () => {
      stop();
      node.style.removeProperty('--slotted-keyboard-inset');
    };
  }, [node, attached]);
}
