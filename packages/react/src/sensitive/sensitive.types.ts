import type { PartialMessages, SensitiveMessages } from '@slotted/core/i18n';
import type { ChangeRequest } from '@slotted/core/state';
import type { ComponentPropsWithRef, ReactNode } from 'react';

export type SensitiveReveal = 'toggle' | 'hold' | 'none';

/** What an application decides once for every sensitive value it draws. */
export interface SensitiveDefaults {
  /**
   * `toggle` reveals on a press of the mask and hides on the next; `hold`
   * reveals while held; `none` leaves it to the privacy mode or the application.
   */
  reveal: SensitiveReveal;
  /** Milliseconds after which a revealed value hides again; `null` never. */
  hideAfter: number | null;
}

export interface SensitiveDefaultsProviderProps extends Partial<SensitiveDefaults> {
  children?: ReactNode;
}

export interface SensitivePrivacyProviderProps {
  /** Whether every sensitive value inside starts hidden. Passing it makes the mode controlled. */
  hidden?: boolean | undefined;
  /**
   * Whether the values start hidden, when the application does not own the
   * mode; `true` by default.
   */
  defaultHidden?: boolean | undefined;
  /** Called when a switch asks to hide or show every value. */
  onHiddenChange?: ((hidden: boolean) => void) | undefined;
  children?: ReactNode;
}

/** The privacy mode in force, and the means to change it from a switch. */
export interface SensitivePrivacy {
  hidden: boolean;
  setHidden: (hidden: boolean) => void;
}

/** What `render` receives: the native props of the root with the family's own attributes. */
export type SensitiveRootProps = ComponentPropsWithRef<'span'> & {
  'data-ui': 'sensitive';
  'data-part': 'root';
};

export interface SensitiveProps extends Omit<ComponentPropsWithRef<'span'>, 'children'> {
  /** What the value is, for the mask's name: "Show balance". */
  label: string;
  /** The value. It keeps its box while hidden, and is neither painted, selected nor read. */
  children: ReactNode;
  revealed?: boolean | undefined;
  defaultRevealed?: boolean | undefined;
  onRevealedChange?: ((revealed: boolean, request: ChangeRequest<boolean>) => void) | undefined;
  reveal?: SensitiveReveal | undefined;
  hideAfter?: number | null | undefined;
  messages?: PartialMessages<SensitiveMessages> | undefined;
  render?: ((props: SensitiveRootProps) => ReactNode) | undefined;
}
