import type { PartialMessages, TabBarMessages } from '@slotted/core/i18n';
import type { ChangeRequest } from '@slotted/core/state';
import type {
  AnchorHTMLAttributes,
  ComponentPropsWithRef,
  MouseEventHandler,
  ReactNode,
  Ref,
} from 'react';

import type { BadgeProps } from '../badge';
import type { DrawerPanelProps } from '../drawer';

export type TabBarSize = 'sm' | 'md' | 'lg';

/** `band` runs from edge to edge; `floating` is a capsule clear of the edges. */
export type TabBarVariant = 'band' | 'floating';

/**
 * `sticky` is the last element of what scrolls and takes its own room at the
 * end of the content; `fixed` holds at the bottom of the viewport wherever it
 * is written; `static` is a row of the application's own layout.
 */
export type TabBarPosition = 'sticky' | 'fixed' | 'static';

/** Why the current destination moved. */
export type TabBarValueReason = Extract<
  ChangeRequest<unknown>['reason'],
  'pointer' | 'keyboard' | 'programmatic'
>;

/** Why the sheet under the last item opened or closed. */
export type TabBarOpenReason = Extract<
  ChangeRequest<unknown>['reason'],
  | 'pointer'
  | 'keyboard'
  | 'select'
  | 'dismiss'
  | 'escape'
  | 'outsidePress'
  | 'back'
  | 'programmatic'
>;

export type TabBarValueRequest = ChangeRequest<string | null>;
export type TabBarOpenRequest = ChangeRequest<boolean>;

/** What an application sets once for every bar under it. */
export interface TabBarDefaults {
  hideOnScroll: boolean;
  material: boolean;
  position: TabBarPosition;
  size: TabBarSize;
  variant: TabBarVariant;
}

export interface TabBarDefaultsProviderProps extends Partial<TabBarDefaults> {
  children?: ReactNode | undefined;
}

/** What the bar hands every part under it. */
export interface TabBarContextValue {
  /** The word of the last item and of the sheet it opens. */
  more: string;
  size: TabBarSize;
  value: string | null;
  /** Asks the current destination to move. */
  select: (value: string, reason: TabBarValueReason, source?: unknown) => void;
}

export interface TabBarProps extends Omit<ComponentPropsWithRef<'nav'>, 'onChange'> {
  /** The current destination an uncontrolled bar starts with, read once. */
  defaultValue?: string | undefined;
  /** Leaves while the reader scrolls down, and is back once they scroll up. */
  hideOnScroll?: boolean | undefined;
  /** The ground lets the content through as it passes under the bar. */
  material?: boolean | undefined;
  /**
   * Words laid over the catalog of the language in force: the landmark's name
   * (`navigation`) and the last item (`more`). A native `aria-label` still wins.
   */
  messages?: PartialMessages<TabBarMessages> | undefined;
  /** Called before the current destination moves, with the request that carries the reason. */
  onValueChange?: ((value: string | null, request: TabBarValueRequest) => void) | undefined;
  position?: TabBarPosition | undefined;
  size?: TabBarSize | undefined;
  /** Present means the application owns the current destination. */
  value?: string | null | undefined;
  variant?: TabBarVariant | undefined;
}

/** What `render` receives: everything the link carries, for a router's own link. */
export interface TabBarLinkRootProps extends Omit<
  AnchorHTMLAttributes<HTMLElement>,
  'aria-current' | 'aria-disabled'
> {
  'aria-current'?: 'page' | undefined;
  'aria-disabled'?: 'true' | undefined;
  'data-part': string;
  ref?: Ref<HTMLElement> | undefined;
}

export interface TabBarItemProps extends Omit<ComponentPropsWithRef<'a'>, 'onClick' | 'ref'> {
  /** Wins over the bar's `value`. A router that writes `aria-current` itself needs neither. */
  current?: boolean | undefined;
  /** The press is refused and the destination stays reachable. */
  disabled?: boolean | undefined;
  /** Runs on a press of the destination, before the link is followed. */
  onClick?: MouseEventHandler<HTMLElement> | undefined;
  ref?: Ref<HTMLElement> | undefined;
  /** Draws the destination with the application's own link. */
  render?: ((props: TabBarLinkRootProps) => ReactNode) | undefined;
  /** What the bar's `value` names this destination by. */
  value?: string | undefined;
}

export type TabBarIconProps = ComponentPropsWithRef<'span'>;

export type TabBarLabelProps = ComponentPropsWithRef<'span'>;

/** A `Badge` with the measure and the tone of a bar: every prop of the badge still applies. */
export type TabBarBadgeProps = BadgeProps;

export interface TabBarMoreProps extends Omit<ComponentPropsWithRef<'button'>, 'value'> {
  /** A `TabBarBadge` for what waits behind the item. */
  badge?: ReactNode | undefined;
  /** The destinations of the sheet, as `TabBarItem`. */
  children?: ReactNode | undefined;
  defaultOpen?: boolean | undefined;
  /** The artwork of the item, in place of the three dots. */
  icon?: ReactNode | undefined;
  /** Called before the sheet opens or closes, with the request that carries the reason. */
  onOpenChange?: ((open: boolean, request: TabBarOpenRequest) => void) | undefined;
  /** Present means the application owns whether the sheet is open. */
  open?: boolean | undefined;
  /**
   * What the sheet carries: a class, a style, an id. It stands outside the bar,
   * so a variable written on the bar does not reach its rows.
   */
  panelProps?: Omit<DrawerPanelProps, 'children' | 'render'> | undefined;
}
