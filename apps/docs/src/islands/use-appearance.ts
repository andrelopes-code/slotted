import { useEffect, useState } from 'react';

import {
  DEFAULT_APPEARANCE,
  readAppearance,
  setAppearance,
  type Appearance,
} from '../lib/appearance';

/** The appearance as React state, written to the page on every change. */
export function useAppearance() {
  const [appearance, setState] = useState<Appearance>(DEFAULT_APPEARANCE);

  useEffect(() => {
    setState(readAppearance());
  }, []);

  function replace(next: Appearance) {
    setState(next);
    setAppearance(next);
  }

  function change(next: Partial<Appearance>) {
    replace({ ...appearance, ...next });
  }

  return { appearance, change, replace };
}
