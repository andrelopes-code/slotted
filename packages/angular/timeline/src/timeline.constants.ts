import { InjectionToken, inject } from '@angular/core';
import type {
  TimelineConnector,
  TimelineGrowing,
  TimelineOrder,
  TimelinePlacement,
  TimelineSide,
  TimelineTimeFormat,
  TimestampValue,
} from '@slotted/core/timeline';
import { inheritDefaults } from '@slotted/core';

export type TimelineMode = 'list' | 'feed';
export type TimelineOrientation = 'vertical' | 'horizontal';
export type TimelineVariant = 'solid' | 'outline' | 'subtle' | 'plain';
export type TimelineTone = 'secondary' | 'accent' | 'info' | 'success' | 'warning' | 'danger';
export type TimelineSize = 'sm' | 'md' | 'lg';
export type TimelineLevel = 2 | 3 | 4 | 5 | 6;
export type TimelineOpenReason = 'pointer' | 'keyboard' | 'programmatic';
export type TimelineLoadMoreReason = 'pointer' | 'keyboard' | 'scroll';
export type TimelineRevealReason = 'pointer' | 'keyboard';
export type {
  TimelineConnector,
  TimelineGrowing,
  TimelineOrder,
  TimelinePlacement,
  TimelineSide,
  TimelineTimeFormat,
  TimestampValue,
};

/** The `mode` of a timeline when nothing states it: `'list'`. */
export const TIMELINE_DEFAULT_MODE: TimelineMode = 'list';
/** The `orientation` of a timeline when nothing states it: `'vertical'`. */
export const TIMELINE_DEFAULT_ORIENTATION: TimelineOrientation = 'vertical';
/** The `placement` of a timeline when nothing states it: `'end'`. */
export const TIMELINE_DEFAULT_PLACEMENT: TimelinePlacement = 'end';
/** The `order` of a timeline when nothing states it: `'oldest-first'`. */
export const TIMELINE_DEFAULT_ORDER: TimelineOrder = 'oldest-first';
/** The `variant` of a timeline when nothing states it: `'subtle'`. */
export const TIMELINE_DEFAULT_VARIANT: TimelineVariant = 'subtle';
/** The `tone` of a timeline when nothing states it: `'secondary'`. */
export const TIMELINE_DEFAULT_TONE: TimelineTone = 'secondary';
/** The `size` of a timeline when nothing states it: `'md'`. */
export const TIMELINE_DEFAULT_SIZE: TimelineSize = 'md';
/** The `growing` of a timeline when nothing states it: `'none'`. */
export const TIMELINE_DEFAULT_GROWING: TimelineGrowing = 'none';
/** The `timeFormat` of a timeline when nothing states it: `'absolute'`. */
export const TIMELINE_DEFAULT_TIME_FORMAT: TimelineTimeFormat = 'absolute';
/** The `level` of a timeline when nothing states it: 3. */
export const TIMELINE_DEFAULT_LEVEL: TimelineLevel = 3;

export interface TimelineDefaults {
  mode?: TimelineMode;
  orientation?: TimelineOrientation;
  placement?: TimelinePlacement;
  order?: TimelineOrder;
  variant?: TimelineVariant;
  tone?: TimelineTone;
  size?: TimelineSize;
  growing?: TimelineGrowing;
  timeFormat?: TimelineTimeFormat;
  timeZone?: string;
  /** The moment relative readings count from, in epoch milliseconds. */
  now?: number;
  level?: TimelineLevel;
}

/**
 * The injection token that holds the defaults of every timeline; set them with
 * `provideTimelineDefaults`.
 */
export const TIMELINE_DEFAULTS_TOKEN = new InjectionToken<TimelineDefaults>(
  'slotted timeline defaults',
  { providedIn: 'root', factory: (): TimelineDefaults => ({}) },
);

/**
 * An application decides once which way its timelines run, which side the
 * events take, how a timestamp is written and in which zone, the moment a
 * relative reading counts from. A timeline that states any of those itself
 * still wins: an explicit input is never overridden by the token. Its words
 * and locale come from the language in force (`provideSlotted`).
 */
export function provideTimelineDefaults(defaults: TimelineDefaults) {
  return {
    provide: TIMELINE_DEFAULTS_TOKEN,
    useFactory: (): TimelineDefaults =>
      inheritDefaults(
        inject(TIMELINE_DEFAULTS_TOKEN, { skipSelf: true, optional: true }),
        {},
        defaults,
      ),
  };
}

/**
 * Reads the defaults `provideTimelineDefaults` set at this injector, for a
 * component that wraps a timeline.
 */
export function injectTimelineDefaults(): TimelineDefaults {
  return inject(TIMELINE_DEFAULTS_TOKEN);
}
