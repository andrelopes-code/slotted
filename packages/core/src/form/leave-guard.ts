/**
 * Asks before a reader leaves a form with unsaved changes. Closing or
 * reloading the tab gets the browser's own prompt (`beforeunload`). A
 * navigation the reader starts — a link, the back button — is held through
 * the Navigation API and handed to `onLeave`, which answers it: `proceed()`
 * replays it, `stay()` drops it. A navigation the application starts in
 * code is left to the application's router, whose state a cancelled
 * `history.pushState` would leave behind the address bar.
 */

export interface LeaveAttempt {
  /** Where the reader was going. */
  readonly url: string;
  /** Goes on with the navigation, without asking again. */
  proceed(): void;
  /** Drops the navigation. */
  stay(): void;
}

export interface LeaveGuardOptions {
  /** Whether there is anything to lose right now. */
  isDirty: () => boolean;
  /** A held navigation, to be answered. */
  onLeave: (attempt: LeaveAttempt) => void;
  /** Whether to hold navigations; `false` keeps only the tab prompt, for a router that blocks on its own. */
  navigations?: boolean;
  /** The window to watch. Default the global one. */
  target?: Window;
}

export interface LeaveGuard {
  /** True just after a `proceed()`, while the navigation it replays runs; a router guard lets it through. */
  released(): boolean;
  destroy(): void;
}

/** Long enough for the unload that follows a replayed navigation, short enough to arm again. */
const RELEASE = 1_000;

interface NavigateEventLike extends Event {
  readonly navigationType: 'push' | 'replace' | 'reload' | 'traverse';
  readonly destination: { readonly url: string; readonly key: string | null };
  readonly hashChange: boolean;
  readonly userInitiated: boolean;
  readonly sourceElement?: Element | null;
  readonly downloadRequest: string | null;
}

interface NavigationLike extends EventTarget {
  navigate(url: string, options?: { history?: 'auto' | 'push' | 'replace' }): unknown;
  traverseTo(key: string): unknown;
}

/** Holds a navigation, and the closing of the tab, while a form has changes to lose. */
export function createLeaveGuard({
  isDirty,
  onLeave,
  navigations = true,
  target = window,
}: LeaveGuardOptions): LeaveGuard {
  const navigation = (target as Window & { navigation?: NavigationLike }).navigation;
  let released = false;
  let holding = false;
  let bypass = false;
  let releaseTimer: ReturnType<typeof setTimeout> | undefined;

  const onBeforeUnload = (event: BeforeUnloadEvent) => {
    if (released || !isDirty()) return;

    event.preventDefault();
  };

  const onNavigate = (raw: Event) => {
    const event = raw as NavigateEventLike;

    if (bypass) {
      bypass = false;

      return;
    }

    if (!event.cancelable || event.hashChange || event.downloadRequest !== null) return;
    if (!event.userInitiated && !event.sourceElement) return;
    if (!isDirty()) return;

    event.preventDefault();

    if (holding) return;

    holding = true;
    onLeave({
      url: event.destination.url,
      proceed: () => {
        holding = false;
        release();
        replay(event);
      },
      stay: () => {
        holding = false;
      },
    });
  };

  function release() {
    released = true;
    bypass = true;
    clearTimeout(releaseTimer);
    // shortcut: a timed release, because nothing reports a same-document replay as finished; upgrade if a replay can outlast it.
    releaseTimer = setTimeout(() => {
      released = false;
      bypass = false;
    }, RELEASE);
  }

  /* A link is clicked again, so a router that owns it handles it as it would have. */
  function replay(event: NavigateEventLike) {
    const source = event.sourceElement;

    if (source instanceof HTMLAnchorElement && source.isConnected) {
      source.click();

      return;
    }

    if (event.navigationType === 'traverse' && event.destination.key !== null) {
      navigation?.traverseTo(event.destination.key);

      return;
    }

    navigation?.navigate(event.destination.url, {
      history: event.navigationType === 'replace' ? 'replace' : 'auto',
    });
  }

  target.addEventListener('beforeunload', onBeforeUnload);
  if (navigations) navigation?.addEventListener('navigate', onNavigate);

  return {
    released: () => released,
    destroy() {
      clearTimeout(releaseTimer);
      target.removeEventListener('beforeunload', onBeforeUnload);
      navigation?.removeEventListener('navigate', onNavigate);
    },
  };
}
