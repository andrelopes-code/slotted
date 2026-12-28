import { createContext, useContext, useMemo } from 'react';

import type { TabBarDefaults, TabBarDefaultsProviderProps } from './tab-bar.types';

const FALLBACK: TabBarDefaults = {
  hideOnScroll: false,
  material: false,
  position: 'sticky',
  size: 'md',
  variant: 'band',
};

const TabBarDefaultsContext = createContext<TabBarDefaults>(FALLBACK);

/** What a bar renders as here, before it states anything of its own. */
export function useTabBarDefaults(): TabBarDefaults {
  return useContext(TabBarDefaultsContext);
}

/** An application decides once how its bar looks and behaves. A bar that states a prop itself still wins. */
export function TabBarDefaultsProvider({ children, ...defaults }: TabBarDefaultsProviderProps) {
  const inherited = useTabBarDefaults();
  const hideOnScroll = defaults.hideOnScroll ?? inherited.hideOnScroll;
  const material = defaults.material ?? inherited.material;
  const position = defaults.position ?? inherited.position;
  const size = defaults.size ?? inherited.size;
  const variant = defaults.variant ?? inherited.variant;

  const value = useMemo(
    () => ({ hideOnScroll, material, position, size, variant }),
    [hideOnScroll, material, position, size, variant],
  );

  return <TabBarDefaultsContext value={value}>{children}</TabBarDefaultsContext>;
}
