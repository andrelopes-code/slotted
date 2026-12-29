import { DOCUMENT } from '@angular/common';
import { afterRenderEffect, computed, DestroyRef, inject, signal, untracked } from '@angular/core';
import type { Signal } from '@angular/core';
import { createFabProgress, tick } from '@slotted/core/fab';
import { getLiveAnnouncer } from '@slotted/core/live-announcer';

import { SlFab } from './fab';

interface FabStatusOptions {
  readonly loading: Signal<boolean>;
  readonly onComplete: () => void;
  readonly progress: Signal<number | null | undefined>;
}

export interface FabStatus {
  /** The button waits for work, or has just finished one: it refuses a press. */
  readonly busy: Signal<boolean>;
  readonly complete: Signal<boolean>;
  /** How much is done while it is being done or told, from 0 to 100. */
  readonly percent: Signal<number | null>;
}

/** The end of a progress is told for a moment, and after it the button is itself at 100 as well. */
type FabEnd = 'complete' | 'settled' | null;

/** Follows the work behind a button, and says out loud that it began, how far it is and that it ended. */
export function injectFabStatus({ loading, onComplete, progress }: FabStatusOptions): FabStatus {
  const fab = inject(SlFab);
  const announcer = inject(DOCUMENT);
  const end = signal<FabEnd>(null);

  const value = computed(() => {
    const now = progress();

    return now == null ? null : Math.min(100, Math.max(0, now));
  });
  const complete = computed(() => end() === 'complete');
  const drawn = computed(() => (value() === 100 && end() === 'settled' ? null : value()));

  const handle = createFabProgress({
    onComplete: () => {
      end.set('complete');
      say(fab.t('complete'));
      if (fab.resolvedHaptics()) tick();
      onComplete();
    },
    onQuarter: (quarter) => say(fab.t('progress', { percent: quarter })),
    onSettle: () => end.set(value() === 100 ? 'settled' : null),
  });
  inject(DestroyRef).onDestroy(() => handle.destroy());

  afterRenderEffect(() => {
    const now = value();

    untracked(() => {
      handle.update(now);
      if (now !== 100 && end() === 'settled') end.set(null);
    });
  });

  afterRenderEffect(() => {
    if (loading()) untracked(() => say(fab.t('loading')));
  });

  function say(message: string) {
    getLiveAnnouncer(announcer).announce(message);
  }

  return {
    busy: computed(() => loading() || complete() || drawn() !== null),
    complete,
    percent: computed(() => (complete() ? 100 : drawn())),
  };
}
