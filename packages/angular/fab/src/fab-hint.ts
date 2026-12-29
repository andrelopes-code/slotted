import { DestroyRef, ElementRef, inject, signal } from '@angular/core';
import type { Signal } from '@angular/core';
import { SlTooltip, TOOLTIP_DEFAULTS } from '@slotted/angular/tooltip';
import type { TooltipDefaults } from '@slotted/angular/tooltip';
import { fabHintSide, fabHintText } from '@slotted/core/fab';

import { SlFab } from './fab';

/** The hint of a button names nothing, because the button has its name, and follows its corner. */
export const FAB_HINT = {
  provide: TOOLTIP_DEFAULTS,
  useFactory: (): TooltipDefaults => {
    const fab = inject(SlFab);

    return {
      ...inject(TOOLTIP_DEFAULTS, { skipSelf: true }),
      describes: 'none',
      get side() {
        return fabHintSide(fab.resolvedPlacement());
      },
    };
  },
};

/**
 * The name of a button, for the eye, while its label is not seen. It is read
 * from the button as the hint opens, and a button whose label is seen, or that
 * takes no hint, keeps the hint closed.
 */
export function injectFabHint(enabled: () => boolean = () => true): Signal<string> {
  const button: HTMLElement = inject(ElementRef).nativeElement;
  const words = signal('');

  const requests = inject(SlTooltip).openChangeRequest.subscribe((request) => {
    if (!request.value) return;

    const name = enabled() ? fabHintText(button) : '';
    if (name === '') request.cancel();
    else words.set(name);
  });
  inject(DestroyRef).onDestroy(() => requests.unsubscribe());

  return words.asReadonly();
}
