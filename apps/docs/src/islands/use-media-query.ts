import { useEffect, useState } from 'react';

import { watchMedia } from '@slotted/core/extent';

/** Whether a media query matches; `false` until the browser has been asked. */
export function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(false);

  useEffect(() => watchMedia(query, setMatches), [query]);

  return matches;
}
