import { withSelectorKey } from '@slotted/core/selector-key';

import { Button } from '../button';
import { useDialog } from './dialog';

/**
 * A sheet's way out when the consumer wrote no footer: one full-width "Close",
 * as every bottom sheet draws. The stylesheet hides it beside a footer of the
 * consumer's own.
 */
export function DialogSheetFooter() {
  const dialog = useDialog();

  return (
    <footer data-automatic="" data-part="footer" data-part-footer="">
      <Button
        fullWidth
        onClick={(event) => dialog.close('dismiss', undefined, event)}
        render={(own) => <button {...withSelectorKey(own, 'part', 'close')} />}
        tone="secondary"
        variant="outline"
      >
        {dialog.t('close')}
      </Button>
    </footer>
  );
}
