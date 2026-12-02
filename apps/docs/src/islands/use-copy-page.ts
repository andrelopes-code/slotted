import { useEffect, useState } from 'react';

import { writeToClipboard } from '@slotted/core/clipboard';

type CopyOutcome = 'idle' | 'copying' | 'copied' | 'refused';

const OUTCOME_MS = 1800;

/** Copies the page's Markdown; the outcome returns to idle after 1.8s. */
export function useCopyPage(markdownHref: string) {
  const [outcome, setOutcome] = useState<CopyOutcome>('idle');

  useEffect(() => {
    if (outcome !== 'copied' && outcome !== 'refused') return;

    const timer = window.setTimeout(() => {
      setOutcome('idle');
    }, OUTCOME_MS);

    return () => {
      window.clearTimeout(timer);
    };
  }, [outcome]);

  function copy() {
    setOutcome('copying');

    void fetch(markdownHref)
      .then((response) => (response.ok ? response.text() : Promise.reject(new Error())))
      .then((markdown) => writeToClipboard(markdown))
      .then((result) => {
        setOutcome(result === 'refused' ? 'refused' : 'copied');
      })
      .catch(() => {
        setOutcome('refused');
      });
  }

  return { copy, outcome };
}
