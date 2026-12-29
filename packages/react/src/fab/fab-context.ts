import type { FabMenuEntry, FabPlacement } from '@slotted/core/fab';
import type { FabMessages, FamilyTranslator } from '@slotted/core/i18n';
import { createContext, useContext } from 'react';

import type { FabOpenReason, FabProps } from './fab.types';

/** What the actions say of themselves to the button and to the root around them. */
export interface FabActionsEntry {
  readonly closeOnSelect: boolean;
  readonly id: string;
  readonly scrim: boolean;
}

/** Asks the actions to open or close, and says where focus goes as they open. */
export type FabOpenRequester = (
  open: boolean,
  reason: FabOpenReason,
  source?: Event,
  entry?: FabMenuEntry,
) => void;

export interface FabContextValue {
  /** The actions written in the family, once they are there. */
  readonly actions: FabActionsEntry | null;
  /** The id of the actions, unless they state one. */
  readonly actionsId: string;
  readonly haptics: boolean;
  readonly open: boolean;
  readonly openOnHover: boolean;
  readonly placement: FabPlacement;
  readonly scroller: FabProps['scroller'];
  readonly t: FamilyTranslator<FabMessages>;
  readonly register: (actions: FabActionsEntry | null) => void;
  readonly request: FabOpenRequester;
}

export const FabContext = createContext<FabContextValue | undefined>(undefined);

/** What the family around a part says. Throws outside one. */
export function useFab(): FabContextValue {
  const context = useContext(FabContext);
  if (context === undefined) throw new Error('The parts of a Fab must be rendered inside a Fab.');

  return context;
}

/** Which of its faces the icon of a button shows. */
export type FabFace = 'mark' | 'cross' | 'check' | 'wait';

/** What a button says to the icon in it: the face it shows, and those it may turn into. */
export interface FabFacesValue {
  readonly faces: readonly FabFace[];
  readonly shown: FabFace;
}

export const FabFacesContext = createContext<FabFacesValue>({ faces: [], shown: 'mark' });

/** The element behind an element or a ref to one, read once there is a document. */
export function resolveScroller(scroller: FabProps['scroller']): HTMLElement | null {
  if (scroller == null) return null;

  return 'current' in scroller ? scroller.current : scroller;
}
