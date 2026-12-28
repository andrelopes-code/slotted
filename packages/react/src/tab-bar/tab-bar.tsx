import '@slotted/styles/tab-bar/tab-bar.css';

import { tabBarMessages } from '@slotted/core/i18n';
import { keyedProps } from '@slotted/core/selector-key';
import { createControllable } from '@slotted/core/state';
import { createTabBar } from '@slotted/core/tab-bar';
import type { TabBarHandle } from '@slotted/core/tab-bar';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';

import { useMessages } from '../i18n';
import { useTabBarDefaults } from './tab-bar-defaults';
import type { TabBarContextValue, TabBarProps } from './tab-bar.types';

const TabBarContext = createContext<TabBarContextValue | undefined>(undefined);

/** What the bar around a part says. Throws outside one. */
export function useTabBar(): TabBarContextValue {
  const context = useContext(TabBarContext);
  if (context === undefined) {
    throw new Error('TabBarItem and TabBarMore must be rendered inside a TabBar.');
  }

  return context;
}

/**
 * The three to five destinations of an application, at the bottom of the
 * screen: a navigation landmark holding a list of links. Written last inside
 * what scrolls, it holds at the bottom edge and takes its own room at the end
 * of the content.
 */
export function TabBar({
  'aria-label': label,
  children,
  defaultValue,
  hideOnScroll,
  material,
  messages,
  onValueChange,
  position,
  ref,
  size,
  value,
  variant,
  ...nativeProps
}: TabBarProps) {
  const defaults = useTabBarDefaults();
  const t = useMessages(tabBarMessages, messages);
  const [ownValue, setOwnValue] = useState<string | null>(defaultValue ?? null);
  const [root, setRoot] = useState<HTMLElement | null>(null);
  const handle = useRef<TabBarHandle | null>(null);

  const currentValue = value === undefined ? ownValue : value;
  const hides = hideOnScroll ?? defaults.hideOnScroll;
  const placed = position ?? defaults.position;
  const resolvedSize = size ?? defaults.size;
  const more = t('more');

  useImperativeHandle(ref, () => root as HTMLElement, [root]);

  useEffect(() => {
    if (root === null) return undefined;

    const bar = createTabBar({ root, hideOnScroll: hides });
    handle.current = bar;

    return () => {
      handle.current = null;
      bar.destroy();
    };
  }, [hides, placed, root]);

  /* Another section opened: the reader sees where they are. */
  useEffect(() => {
    handle.current?.show();
  }, [currentValue]);

  const select = useCallback<TabBarContextValue['select']>(
    (next, reason, source) => {
      const state = createControllable<string | null>({
        controlled: value,
        initial: ownValue,
        onRequest: (request) => onValueChange?.(request.value, request),
      });
      if (state.request(next, reason, source)) setOwnValue(next);
    },
    [onValueChange, ownValue, value],
  );

  const context = useMemo(
    () => ({ more, select, size: resolvedSize, value: currentValue }),
    [currentValue, more, resolvedSize, select],
  );

  return (
    <TabBarContext value={context}>
      <nav
        {...keyedProps({
          ...nativeProps,
          'aria-label': label ?? t('navigation'),
          'data-material': (material ?? defaults.material) ? '' : undefined,
          'data-part': 'root',
          'data-position': placed,
          'data-size': resolvedSize,
          'data-ui': 'tab-bar',
          'data-variant': variant ?? defaults.variant,
        })}
        ref={setRoot}
      >
        <ul data-part="list" data-part-list="">
          {children}
        </ul>
      </nav>
    </TabBarContext>
  );
}
