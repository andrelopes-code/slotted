import { attachContentSheet } from '@slotted/core/extent';
import type { Sheet } from '@slotted/core/extent';
import { useEffect, useLayoutEffect, useRef } from 'react';

/* The server has no layout effect, and a sheet is only ever drawn on the client. */
const useIsomorphicLayoutEffect = typeof document === 'undefined' ? useEffect : useLayoutEffect;

export interface UseSheetOptions {
  /** Whether the family presents its layer as a sheet now. */
  readonly enabled: boolean;
  readonly layer: HTMLElement | null;
  readonly panel: HTMLElement | null;
  /** Whether the family is open, and the sheet may travel up. */
  readonly open: boolean;
  /** The part that scrolls inside the panel; left out, the panel and its content are one scroll. */
  readonly body?: (() => HTMLElement | null) | undefined;
  /** A hand asked for the close: a release past the threshold, or a pull by the grip. */
  readonly onClose: () => void;
  /** The panel arrived out of sight: the family's exit is over. */
  readonly onHidden: () => void;
}

/**
 * The bottom sheet of a family whose phone presentation is one: `Popover`,
 * `Menu`, `Select` and the pickers (`attachContentSheet`). It travels up as the
 * family opens and down as it closes, in the sheet's tokens, and a hand that
 * lets it go past the threshold asks the family to close.
 */
export function useSheet({
  body,
  enabled,
  layer,
  onClose,
  onHidden,
  open,
  panel,
}: UseSheetOptions) {
  const latest = useRef({ body, onClose, onHidden, open });
  latest.current = { body, onClose, onHidden, open };
  const sheet = useRef<Sheet | null>(null);

  useIsomorphicLayoutEffect(() => {
    if (!enabled || layer === null || panel === null) return;

    const current = attachContentSheet(layer, panel, {
      body: () => latest.current.body?.() ?? null,
      isOpen: () => latest.current.open,
      onClose: () => latest.current.onClose(),
      onHidden: () => latest.current.onHidden(),
    });
    sheet.current = current;

    return () => {
      current.destroy();
      sheet.current = null;
    };
  }, [enabled, layer, panel]);

  /* After the attach above, so a sheet attached open travels up. */
  useIsomorphicLayoutEffect(() => {
    sheet.current?.sync(open);
  }, [enabled, layer, open, panel]);
}
