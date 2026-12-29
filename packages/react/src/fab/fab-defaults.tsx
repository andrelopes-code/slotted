import { createContext, useContext, useMemo } from 'react';

import type { FabDefaults, FabDefaultsProviderProps } from './fab.types';

const FALLBACK: FabDefaults = {
  extended: 'auto',
  haptics: true,
  hideOnScroll: false,
  placement: 'bottom-end',
  position: 'fixed',
  shape: 'full',
  size: 'md',
  tone: 'accent',
};

const FabDefaultsContext = createContext<FabDefaults>(FALLBACK);

/** What a floating button renders as here, before it states anything of its own. */
export function useFabDefaults(): FabDefaults {
  return useContext(FabDefaultsContext);
}

/** An application decides once how its floating buttons look and behave. A button that states a prop itself still wins. */
export function FabDefaultsProvider({ children, ...defaults }: FabDefaultsProviderProps) {
  const inherited = useFabDefaults();
  const extended = defaults.extended ?? inherited.extended;
  const haptics = defaults.haptics ?? inherited.haptics;
  const hideOnScroll = defaults.hideOnScroll ?? inherited.hideOnScroll;
  const placement = defaults.placement ?? inherited.placement;
  const position = defaults.position ?? inherited.position;
  const shape = defaults.shape ?? inherited.shape;
  const size = defaults.size ?? inherited.size;
  const tone = defaults.tone ?? inherited.tone;

  const value = useMemo(
    () => ({ extended, haptics, hideOnScroll, placement, position, shape, size, tone }),
    [extended, haptics, hideOnScroll, placement, position, shape, size, tone],
  );

  return <FabDefaultsContext value={value}>{children}</FabDefaultsContext>;
}
