import type { ReactNode } from 'react';

import type { FamilyTranslator, PartialMessages, SessionTimeoutMessages } from '@slotted/core/i18n';
import type { SessionEndReason, SessionPhase } from '@slotted/core/session-timeout';
import type { TimerFormat } from '@slotted/core/timer';

import type { ButtonProps } from '../button';
import type { DialogDescriptionProps, DialogTitleProps } from '../dialog';

/** An instant: a `Date`, milliseconds since the epoch, or an ISO 8601 text. */
export type SessionInstant = Date | number | string;

/** What renewing the session returns: the server's new end, or nothing when it keeps none. */
export type SessionExtendResult = SessionInstant | null | undefined | void;

export interface UseSessionTimeoutOptions {
  /** Milliseconds without activity before the warning. */
  idleTimeout: number;
  /** Milliseconds the warning lasts; never less than 20 seconds. Default one minute. */
  warningDuration?: number | undefined;
  /** The server's own end of the session; the session never outlives it. */
  expiresAt?: SessionInstant | null | undefined;
  /**
   * The channel the tabs of the application share the session on, named by the
   * application; `null` keeps the session to this tab.
   */
  channel: string | null;
  /** Renews the session on the server. A rejection keeps the warning and shows the error. */
  onExtend?: (() => Promise<SessionExtendResult> | SessionExtendResult) | undefined;
  /** Called once when the session ends, with why. */
  onExpire?: ((reason: SessionEndReason) => void) | undefined;
  /** Words laid over the catalog of the locale in force; the hook says the time left with them. */
  messages?: PartialMessages<SessionTimeoutMessages> | undefined;
}

export interface SessionTimeoutState {
  readonly phase: SessionPhase;
  readonly endsAt: number;
  readonly warnsAt: number;
  /** Whether a renewal is in progress. */
  readonly extending: boolean;
  /** Whether the last renewal failed. */
  readonly failed: boolean;
  /** Renews the session: `onExtend`, then the idle time starts again in every tab. */
  extend(): void;
  /** Ends the session now, in every tab. */
  signOut(): void;
}

export interface SessionTimeoutProps extends UseSessionTimeoutOptions {
  /** Milliseconds before the end at which the timer turns to the warning tone. Default 30% of the warning, at least 15 seconds. */
  warnAt?: number | undefined;
  /** Milliseconds before the end at which the timer turns to the danger tone. Default 10 seconds. */
  dangerAt?: number | undefined;
  /** How the timer writes the time left. Default `digital`. */
  format?: TimerFormat | undefined;
  /**
   * The content of the alert dialog, in place of the default dial, words and
   * actions: compose the `SessionTimeout*` parts, the dialog's own parts and
   * any markup of the application's identity.
   */
  children?: ReactNode;
}

/** What the parts read: the session, its words and the timer's settings. */
export interface SessionTimeoutContextValue {
  readonly session: SessionTimeoutState;
  readonly t: FamilyTranslator<SessionTimeoutMessages>;
  readonly warnAt: number;
  readonly dangerAt: number;
  readonly format: TimerFormat | undefined;
}

export interface SessionTimeoutTimerProps {
  /** What the timer draws beside its digits. Default the dial; `null` leaves the digits alone. */
  children?: ReactNode;
}

export interface SessionTimeoutDialProps {
  /** The word under the digits. Default the catalog's `remaining`. */
  caption?: string | undefined;
}

export type SessionTimeoutTitleProps = DialogTitleProps;
export type SessionTimeoutDescriptionProps = DialogDescriptionProps;

export interface SessionTimeoutErrorProps {
  /** The sentence shown when a renewal fails. Default the catalog's `extendFailed`. */
  children?: ReactNode;
}

/** A button of the button family; `loading` and `disabled` follow the renewal. */
export type SessionTimeoutActionProps = Omit<ButtonProps, 'loading' | 'children'> & {
  /** The button's words. Default the catalog's `stay` or `signOut`. */
  children?: ReactNode;
};
