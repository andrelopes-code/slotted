import { inject, InjectionToken } from '@angular/core';
import type { ChangeReason } from '@slotted/core/state';
import { inheritDefaults } from '@slotted/core';

export type MessageAlign = 'start' | 'end';
export type MessageLayout = 'bubble' | 'thread';
export type MessageActionsVisibility = 'always' | 'hover';
export type MessageStatus = 'sending' | 'sent' | 'delivered' | 'read' | 'failed' | 'streaming';
export type BubbleVariant = 'solid' | 'soft' | 'outline' | 'plain';
export type BubbleTone = 'accent' | 'secondary' | 'info' | 'success' | 'warning' | 'danger';
/** `bubble` draws a raised frame around the steps; `plain` draws the steps alone. */
export type MessageActivityVariant = 'bubble' | 'plain';
export type MessageActivityStepStatus = 'complete' | 'current' | 'pending';

/** Why a version, a reaction or a clamp moved. */
export type MessageChangeReason = Extract<ChangeReason, 'pointer' | 'keyboard'>;

/** A request to send a message again. It carries no value. */
export interface MessageRetryRequest {
  readonly reason: MessageChangeReason;
  readonly source: Event;
}

export interface MessageDefaults {
  layout: MessageLayout;
  actionsVisibility: MessageActionsVisibility;
  variant: BubbleVariant;
  tone: BubbleTone;
}

const FALLBACK: MessageDefaults = {
  layout: 'bubble',
  actionsVisibility: 'hover',
  variant: 'soft',
  tone: 'secondary',
};

/**
 * The injection token that holds the defaults of every message; set them with
 * `provideMessageDefaults`.
 */
export const MESSAGE_DEFAULTS = new InjectionToken<MessageDefaults>('slotted message defaults', {
  providedIn: 'root',
  factory: () => FALLBACK,
});

/**
 * An application decides once how its messages are laid out, when their
 * actions show, and what a bubble paints when nothing infers it. A group, a
 * row or a bubble that states any of them still wins. Its words come from the
 * language in force (`provideSlotted`).
 */
export function provideMessageDefaults(defaults: Partial<MessageDefaults>) {
  return {
    provide: MESSAGE_DEFAULTS,
    useFactory: (): MessageDefaults =>
      inheritDefaults(
        inject(MESSAGE_DEFAULTS, { skipSelf: true, optional: true }),
        FALLBACK,
        defaults,
      ),
  };
}

/**
 * Reads the defaults `provideMessageDefaults` set at this injector, for a
 * component that wraps a message.
 */
export function injectMessageDefaults(): MessageDefaults {
  return inject(MESSAGE_DEFAULTS);
}

/** A click from Enter or Space has no detail. */
export function reasonOf(event: Event): MessageChangeReason {
  return (event as MouseEvent).detail === 0 ? 'keyboard' : 'pointer';
}
