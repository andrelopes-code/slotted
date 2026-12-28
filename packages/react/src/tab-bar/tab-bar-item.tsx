import { definedProps, keyedProps } from '@slotted/core/selector-key';
import type { MouseEvent, Ref } from 'react';

import { Badge } from '../badge';
import { useTabBar } from './tab-bar';
import { useCloseSheet } from './tab-bar-sheet';
import type {
  TabBarBadgeProps,
  TabBarIconProps,
  TabBarItemProps,
  TabBarLabelProps,
  TabBarLinkRootProps,
} from './tab-bar.types';

/**
 * One destination: a link where it has an address, a button where the
 * application routes in state, or the router's own link through `render`.
 * Inside `TabBarMore` it is a row of the sheet, and a press closes the sheet.
 */
export function TabBarItem({
  children,
  current,
  disabled = false,
  href,
  onClick,
  ref,
  render,
  value,
  ...nativeProps
}: TabBarItemProps) {
  const bar = useTabBar();
  const closeSheet = useCloseSheet();

  const isCurrent = current ?? (value !== undefined && bar.value === value);

  function handleClick(event: MouseEvent<HTMLElement>) {
    if (disabled) {
      event.preventDefault();

      return;
    }

    onClick?.(event);
    if (event.defaultPrevented || opensElsewhere(event)) return;

    if (value !== undefined) bar.select(value, activationReason(event), event.nativeEvent);
    closeSheet?.(event.nativeEvent);
  }

  const linkProps: TabBarLinkRootProps = definedProps(
    keyedProps({
      ...nativeProps,
      'aria-current': isCurrent ? ('page' as const) : undefined,
      'aria-disabled': disabled ? ('true' as const) : undefined,
      children,
      'data-current': isCurrent ? '' : undefined,
      'data-disabled': disabled ? '' : undefined,
      'data-part': 'link',
      href,
      onClick: handleClick,
      ref,
    }),
  );

  return (
    <li data-part="item" data-part-item="">
      {render?.(linkProps)}

      {render === undefined && href !== undefined && (
        <a {...linkProps} ref={ref as Ref<HTMLAnchorElement>} />
      )}

      {render === undefined && href === undefined && (
        <button {...linkProps} ref={ref as Ref<HTMLButtonElement>} type="button" />
      )}
    </li>
  );
}

/**
 * The mark of a destination. Two glyphs with `data-when="rest"` and
 * `data-when="current"` draw the outline and the filled artwork.
 */
export function TabBarIcon(props: TabBarIconProps) {
  return <span aria-hidden="true" {...props} data-part="icon" data-part-icon="" />;
}

/** One or two words, on one line. */
export function TabBarLabel(props: TabBarLabelProps) {
  return <span {...props} data-part="label" data-part-label="" />;
}

/**
 * A count, a word or a dot on the shoulder of the icon. Written after the
 * label, it is read after it: what the number counts is `VisuallyHidden`
 * content of the badge.
 */
export function TabBarBadge(props: TabBarBadgeProps) {
  return (
    <>
      {/* The space keeps the label and the count two words in the name of the link. */}{' '}
      <span data-part="badge" data-part-badge="">
        <Badge size="sm" tone="danger" variant="solid" {...props} />
      </span>
    </>
  );
}

/** A press that opens another tab or window leaves this page where it is. */
function opensElsewhere(event: MouseEvent) {
  return event.metaKey || event.ctrlKey || event.shiftKey;
}

/** A click the keyboard makes reports no detail; a pointer's reports the count. */
function activationReason(event: MouseEvent) {
  return event.detail === 0 ? ('keyboard' as const) : ('pointer' as const);
}
