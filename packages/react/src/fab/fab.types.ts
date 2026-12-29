import type { FabPlacement } from '@slotted/core/fab';
import type { FabMessages, PartialMessages } from '@slotted/core/i18n';
import type { ChangeRequest } from '@slotted/core/state';
import type {
  AnchorHTMLAttributes,
  ComponentPropsWithRef,
  MouseEventHandler,
  ReactNode,
  Ref,
  RefObject,
} from 'react';

import type { BadgeProps } from '../badge';

export type { FabPlacement } from '@slotted/core/fab';

export type FabSize = 'sm' | 'md' | 'lg';

/** `accent` for the action of the screen, `secondary` and `surface` for a quieter one. */
export type FabTone = 'accent' | 'secondary' | 'surface';

/** `full` is a circle that opens into a pill; `rounded` a square with soft corners. */
export type FabShape = 'full' | 'rounded';

/** `fixed` is a corner of the viewport; `sticky` a corner of the pane it is written in. */
export type FabPosition = 'fixed' | 'sticky';

/**
 * `auto` folds the label while the reader scrolls down; `true` keeps it seen;
 * `false` keeps it away, and the hint of the button shows it.
 */
export type FabExtended = boolean | 'auto';

/** Where the actions open to. */
export type FabDirection = 'up' | 'down' | 'start' | 'end';

/** Why the actions opened or closed. */
export type FabOpenReason = Extract<
  ChangeRequest<unknown>['reason'],
  'pointer' | 'keyboard' | 'select' | 'escape' | 'outsidePress' | 'back' | 'blur' | 'programmatic'
>;

/** Why the button moved to another place. */
export type FabPlacementReason = Extract<ChangeRequest<unknown>['reason'], 'pointer' | 'keyboard'>;

export type FabOpenRequest = ChangeRequest<boolean>;
export type FabPlacementRequest = ChangeRequest<FabPlacement>;

/** What an application sets once for every floating button under it. */
export interface FabDefaults {
  extended: FabExtended;
  haptics: boolean;
  hideOnScroll: boolean;
  placement: FabPlacement;
  position: FabPosition;
  shape: FabShape;
  size: FabSize;
  tone: FabTone;
}

export interface FabDefaultsProviderProps extends Partial<FabDefaults> {
  children?: ReactNode | undefined;
}

export interface FabProps extends ComponentPropsWithRef<'div'> {
  /** Whether the actions of an uncontrolled button start open, read once. */
  defaultOpen?: boolean | undefined;
  /** The place an uncontrolled button starts at, read once. */
  defaultPlacement?: FabPlacement | undefined;
  extended?: FabExtended | undefined;
  /** A tick of 8 milliseconds as the actions open, a progress ends and a drag lands. */
  haptics?: boolean | undefined;
  /**
   * Leaves whole while the reader scrolls down, and is back once they scroll up or stop. The
   * label does not fold meanwhile.
   */
  hideOnScroll?: boolean | undefined;
  /** Words laid over the catalog of the language in force. */
  messages?: PartialMessages<FabMessages> | undefined;
  /**
   * Lets the reader drag the button to another of six places, or move it with the arrow keys. It
   * stays on the screen and below a `PageHeader`, held or let go.
   */
  movable?: boolean | undefined;
  /** Called before the actions open or close, with the request that carries the reason. */
  onOpenChange?: ((open: boolean, request: FabOpenRequest) => void) | undefined;
  /** Called before the button takes another place, with the request that carries the reason. */
  onPlacementChange?: ((placement: FabPlacement, request: FabPlacementRequest) => void) | undefined;
  /** Present means the application owns whether the actions are open. */
  open?: boolean | undefined;
  /** Opens the actions under a mouse too. A finger and the keyboard still press. */
  openOnHover?: boolean | undefined;
  /** Present means the application owns the place. */
  placement?: FabPlacement | undefined;
  position?: FabPosition | undefined;
  /** How long the scroll rests before `hideOnScroll` brings the button back, in milliseconds. */
  revealDelay?: number | undefined;
  /** What the reader scrolls, where the button is not written inside it. */
  scroller?: HTMLElement | RefObject<HTMLElement | null> | null | undefined;
  shape?: FabShape | undefined;
  size?: FabSize | undefined;
  tone?: FabTone | undefined;
  /** `false` takes the button away in motion, and out of the tab order. */
  visible?: boolean | undefined;
}

/** What `render` receives: everything the element carries, for a router's own link. */
export interface FabButtonRootProps extends Omit<AnchorHTMLAttributes<HTMLElement>, 'type'> {
  'data-part': string;
  /** A callback, which a link's own ref accepts as it is. */
  ref?: ((node: HTMLElement | null) => void) | undefined;
}

export interface FabButtonProps extends Omit<ComponentPropsWithRef<'button'>, 'onClick' | 'ref'> {
  /** The press is refused and the button stays reachable. */
  disabled?: boolean | undefined;
  /** Makes the button a link. */
  href?: string | undefined;
  /** The mark turns into the loader, and the press is refused. */
  loading?: boolean | undefined;
  onClick?: MouseEventHandler<HTMLElement> | undefined;
  /** Called once as `progress` reaches 100. */
  onComplete?: (() => void) | undefined;
  /** How much of the work is done, from 0 to 100, drawn on the outline of the button. */
  progress?: number | null | undefined;
  ref?: Ref<HTMLElement> | undefined;
  /** Draws the button with the application's own link. */
  render?: ((props: FabButtonRootProps) => ReactNode) | undefined;
  /** Shown in the hint and announced; the application listens for the keys. */
  shortcut?: string | undefined;
  /** `false` leaves the hint to the application. It shows only while the label is not seen. */
  tooltip?: boolean | undefined;
}

export type FabIconProps = ComponentPropsWithRef<'span'>;

export type FabLabelProps = ComponentPropsWithRef<'span'>;

/** A `Badge` with the measure and the tone of a floating button: every prop of the badge still applies. */
export type FabBadgeProps = BadgeProps;

export interface FabActionsProps extends ComponentPropsWithRef<'div'> {
  /** Whether a pressed action closes the actions. Default `true`. */
  closeOnSelect?: boolean | undefined;
  /** Default: away from the edge the button stands at. */
  direction?: FabDirection | undefined;
  /** Dims the page under the open actions. */
  scrim?: boolean | undefined;
}

export interface FabActionProps extends Omit<ComponentPropsWithRef<'button'>, 'onClick' | 'ref'> {
  /** The press is refused and the action stays reachable. */
  disabled?: boolean | undefined;
  /** Makes the action a link. */
  href?: string | undefined;
  onClick?: MouseEventHandler<HTMLElement> | undefined;
  ref?: Ref<HTMLElement> | undefined;
  /** Draws the action with the application's own link. */
  render?: ((props: FabButtonRootProps) => ReactNode) | undefined;
}

export type FabGroupProps = ComponentPropsWithRef<'div'>;

export interface FabBackToTopProps extends ComponentPropsWithRef<'button'> {
  /** How far down the reader is before the button comes, in pixels. Default 120. */
  threshold?: number | undefined;
}
