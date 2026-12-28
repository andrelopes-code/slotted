import { keyedProps } from '@slotted/core/selector-key';
import { createControllable } from '@slotted/core/state';
import { observeCurrent } from '@slotted/core/tab-bar';
import { useEffect, useState } from 'react';

import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerHeader,
  DrawerPanel,
  DrawerResizer,
  DrawerTitle,
  DrawerTrigger,
} from '../drawer';
import { Glyph, Icon } from '../icon';
import { useTabBar } from './tab-bar';
import { TabBarIcon, TabBarLabel } from './tab-bar-item';
import { TabBarSheetContext } from './tab-bar-sheet';
import type { TabBarMoreProps, TabBarOpenReason } from './tab-bar.types';

/**
 * The last item of a bar with more destinations than it shows: a button that
 * opens the others in a bottom sheet. It is drawn current while the current
 * destination is one of them.
 */
export function TabBarMore({
  badge,
  children,
  defaultOpen = false,
  icon,
  onOpenChange,
  open,
  panelProps,
  ...nativeProps
}: TabBarMoreProps) {
  const bar = useTabBar();
  const [ownOpen, setOwnOpen] = useState(defaultOpen);
  const [current, setCurrent] = useState(false);
  const [list, setList] = useState<HTMLElement | null>(null);

  const isOpen = open ?? ownOpen;

  useEffect(() => {
    if (list === null) return undefined;

    return observeCurrent(list, setCurrent);
  }, [list]);

  function request(next: boolean, reason: TabBarOpenReason, source?: unknown) {
    const state = createControllable<boolean>({
      controlled: open,
      initial: ownOpen,
      onRequest: (change) => onOpenChange?.(change.value, change),
    });
    if (state.request(next, reason, source)) setOwnOpen(next);
  }

  function handleSelect(source?: unknown) {
    request(false, 'select', source);
  }

  return (
    <li data-part="more" data-part-more="">
      <Drawer
        mount="eager"
        open={isOpen}
        side="bottom"
        onOpenChange={(next, { reason, source }) => request(next, reason, source)}
      >
        <DrawerTrigger
          {...nativeProps}
          render={(trigger) => (
            <button
              {...keyedProps({
                ...trigger,
                'data-current': current ? '' : undefined,
                'data-part': 'link',
              })}
            >
              <TabBarIcon>
                {icon ?? (
                  <Icon>
                    <Glyph name="ellipsis" />
                  </Icon>
                )}
              </TabBarIcon>
              <TabBarLabel>{bar.more}</TabBarLabel>
              {badge}
            </button>
          )}
        />

        <DrawerPanel {...panelProps}>
          <DrawerResizer />
          <DrawerHeader>
            <DrawerTitle>{bar.more}</DrawerTitle>
            <DrawerClose />
          </DrawerHeader>
          <DrawerBody>
            <TabBarSheetContext value={handleSelect}>
              <ul
                {...keyedProps({
                  'data-part': 'more-list',
                  'data-size': bar.size,
                  'data-ui': 'tab-bar',
                })}
                ref={setList}
              >
                {children}
              </ul>
            </TabBarSheetContext>
          </DrawerBody>
        </DrawerPanel>
      </Drawer>
    </li>
  );
}
