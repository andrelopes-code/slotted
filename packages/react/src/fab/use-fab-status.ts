import { createFabProgress, tick } from '@slotted/core/fab';
import type { FabProgressHandle } from '@slotted/core/fab';
import { getLiveAnnouncer } from '@slotted/core/live-announcer';
import { useEffect, useRef, useState } from 'react';

import { useFab } from './fab-context';

interface FabStatusOptions {
  readonly loading: boolean;
  readonly onComplete: (() => void) | undefined;
  readonly progress: number | null | undefined;
}

export interface FabStatus {
  /** The button waits for work, or has just finished one: it refuses a press. */
  readonly busy: boolean;
  readonly complete: boolean;
  /** How much is done while it is being done or told, from 0 to 100. */
  readonly percent: number | null;
}

/** The end of a progress is told for a moment, and after it the button is itself at 100 as well. */
type FabEnd = 'complete' | 'settled' | null;

/** Follows the work behind a button, and says out loud that it began, how far it is and that it ended. */
export function useFabStatus({ loading, onComplete, progress }: FabStatusOptions): FabStatus {
  const { haptics, t } = useFab();
  const [end, setEnd] = useState<FabEnd>(null);
  const handle = useRef<FabProgressHandle | null>(null);
  const percent = progress == null ? null : Math.min(100, Math.max(0, progress));
  const latest = useRef({ haptics, onComplete, percent, t });
  latest.current = { haptics, onComplete, percent, t };

  useEffect(() => {
    const created = createFabProgress({
      onComplete: () => {
        setEnd('complete');
        say(latest.current.t('complete'));
        if (latest.current.haptics) tick();
        latest.current.onComplete?.();
      },
      onQuarter: (quarter) => say(latest.current.t('progress', { percent: quarter })),
      onSettle: () => setEnd(latest.current.percent === 100 ? 'settled' : null),
    });
    handle.current = created;

    return created.destroy;
  }, []);

  useEffect(() => {
    handle.current?.update(percent);
    if (percent !== 100) setEnd((current) => (current === 'settled' ? null : current));
  }, [percent]);

  useEffect(() => {
    if (loading) say(latest.current.t('loading'));
  }, [loading]);

  const complete = end === 'complete';
  const drawn = percent === 100 && end === 'settled' ? null : percent;

  return {
    busy: loading || complete || drawn !== null,
    complete,
    percent: complete ? 100 : drawn,
  };
}

function say(message: string) {
  getLiveAnnouncer(document).announce(message);
}
