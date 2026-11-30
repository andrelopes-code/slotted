import { useEffect, useState } from 'react';

import { writeToClipboard } from '@slotted/core/clipboard';

import { appearanceStylesheet, type Appearance } from '../lib/appearance';

type CopyOutcome = 'idle' | 'copied' | 'refused';

const OUTCOME_MS = 1800;

/** Copies the appearance as a stylesheet; the outcome returns to idle after 1.8s. */
export function useCopyStylesheet(appearance: Appearance) {
  const [outcome, setOutcome] = useState<CopyOutcome>('idle');

  useEffect(() => {
    if (outcome === 'idle') return;

    const timer = window.setTimeout(() => {
      setOutcome('idle');
    }, OUTCOME_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [outcome]);

  function copy() {
    void writeToClipboard(appearanceStylesheet(appearance)).then((result) => {
      setOutcome(result === 'refused' ? 'refused' : 'copied');
    });
  }

  return { copy, outcome };
}
