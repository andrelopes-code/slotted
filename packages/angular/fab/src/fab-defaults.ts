import { inject, Injectable, InjectionToken } from '@angular/core';
import { inheritDefaults } from '@slotted/core';
import type { FabPlacement } from '@slotted/core/fab';
import type { ChangeRequest } from '@slotted/core/state';

export type { FabPlacement } from '@slotted/core/fab';

export type FabSize = 'sm' | 'md' | 'lg';

/** `accent` for the action of the screen, `secondary` and `surface` for a quieter one. */
export type FabTone = 'accent' | 'secondary' | 'surface';

/** `full` is a circle that opens into a pill; `rounded` a square with soft corners. */
export type FabShape = 'full' | 'rounded';

/** `fixed` is a corner of the viewport; `sticky` a corner of the pane it is written in. */
export type FabPosition = 'fixed' | 'sticky';

/**
 * `auto` folds the label while the reader scrolls down; `true` keeps it seen;
 * `false` keeps it away, and the hint of the button shows it.
 */
export type FabExtended = boolean | 'auto';

/** Where the actions open to. */
export type FabDirection = 'up' | 'down' | 'start' | 'end';

/** Why the actions opened or closed. */
export type FabOpenReason = Extract<
  ChangeRequest<unknown>['reason'],
  'pointer' | 'keyboard' | 'select' | 'escape' | 'outsidePress' | 'back' | 'blur' | 'programmatic'
>;

/** Why the button moved to another place. */
export type FabPlacementReason = Extract<ChangeRequest<unknown>['reason'], 'pointer' | 'keyboard'>;

/** What `openChangeRequest` emits: the reason, the event, and `cancel()` to refuse the move. */
export type FabOpenRequest = ChangeRequest<boolean>;

/** What `placementChangeRequest` emits: the reason, the event, and `cancel()` to refuse the move. */
export type FabPlacementRequest = ChangeRequest<FabPlacement>;

/** What an application sets once for every floating button under it. */
export interface FabDefaults {
  extended: FabExtended;
  haptics: boolean;
  hideOnScroll: boolean;
  placement: FabPlacement;
  position: FabPosition;
  shape: FabShape;
  size: FabSize;
  tone: FabTone;
}

/** The contract's defaults. */
export const FAB_FALLBACK: FabDefaults = {
  extended: 'auto',
  haptics: true,
  hideOnScroll: false,
  placement: 'bottom-end',
  position: 'fixed',
  shape: 'full',
  size: 'md',
  tone: 'accent',
};

/** Holds what `provideFabDefaults` sets. An application reads it with `injectFabDefaults`. */
export const FAB_DEFAULTS = new InjectionToken<FabDefaults>('slotted fab defaults', {
  providedIn: 'root',
  factory: () => FAB_FALLBACK,
});

/** An application decides once how its floating buttons look and behave. A button that states an input itself still wins. */
export function provideFabDefaults(defaults: Partial<FabDefaults>) {
  return {
    provide: FAB_DEFAULTS,
    useFactory: (): FabDefaults =>
      inheritDefaults(
        inject(FAB_DEFAULTS, { skipSelf: true, optional: true }),
        FAB_FALLBACK,
        defaults,
      ),
  };
}

/** What a floating button renders as here, before it states anything of its own. */
export function injectFabDefaults(): FabDefaults {
  return inject(FAB_DEFAULTS);
}

/** Names the button and its actions for each other. */
@Injectable({ providedIn: 'root' })
export class SlFabIdFactory {
  private count = 0;

  next(part: string) {
    this.count += 1;

    return `slotted-fab-${this.count}-${part}`;
  }
}
