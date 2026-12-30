import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';

import { SlDialogDescription, SlDialogTitle } from '@slotted/angular/dialog';
import { SlTimer, SlTimerRing } from '@slotted/angular/timer';

import { SlSessionTimeoutDial } from './session-timeout-dial';
import { SlSessionWatch } from './session-watch';

/** What the timer draws beside its digits. */
export type SessionTimeoutFigure = 'dial' | 'ring' | 'none';

/**
 * The time left of the warning, with its tones, and a figure beside the
 * digits: the dial, the timer's ring, or none. For another drawing, write
 * `slTimer` with the values of `slSessionWatch`.
 */
@Component({
  selector: 'sl-session-timeout-timer',
  standalone: true,
  imports: [SlSessionTimeoutDial, SlTimer, SlTimerRing],
  template: `<span
    slTimer
    [dangerAt]="session.dangerAt()"
    [deadline]="session.snapshot().endsAt"
    [format]="session.format()"
    [from]="session.snapshot().warnsAt"
    [label]="session.t('timeLeft')"
    [warnAt]="session.resolvedWarnAt()"
  >
    @switch (figure()) {
      @case ('dial') {
        <span slSessionTimeoutDial></span>
      }
      @case ('ring') {
        <span slTimerRing></span>
      }
    }
  </span>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[style.display]': '"contents"' },
})
export class SlSessionTimeoutTimer {
  /** What is drawn beside the digits. Default `dial`. */
  readonly figure = input<SessionTimeoutFigure>('dial');

  protected readonly session = inject(SlSessionWatch);
}

/** The dialog's title; the catalog's `title` unless given content. */
@Component({
  selector: '[slSessionTimeoutTitle]',
  standalone: true,
  hostDirectives: [SlDialogTitle],
  template: `<ng-content>{{ session.t('title') }}</ng-content>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SlSessionTimeoutTitle {
  protected readonly session = inject(SlSessionWatch);
}

/** The dialog's description; the catalog's `description` unless given content. */
@Component({
  selector: '[slSessionTimeoutDescription]',
  standalone: true,
  hostDirectives: [SlDialogDescription],
  template: `<ng-content>{{ session.t('description') }}</ng-content>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SlSessionTimeoutDescription {
  protected readonly session = inject(SlSessionWatch);
}

/**
 * A line that is always there and speaks when a renewal fails, so the dialog
 * never grows; the catalog's `extendFailed` unless given content.
 */
@Component({
  selector: '[slSessionTimeoutError]',
  standalone: true,
  template: `@if (session.failed()) {
    <ng-content>{{ session.t('extendFailed') }}</ng-content>
  }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'data-part': 'error', 'data-part-error': '', role: 'alert' },
})
export class SlSessionTimeoutError {
  protected readonly session = inject(SlSessionWatch);
}
