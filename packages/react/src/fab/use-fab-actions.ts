import { Children, isValidElement, useId, useMemo, useState } from 'react';
import type { ReactElement, ReactNode } from 'react';

import { FabActions } from './fab-actions';
import type { FabActionsEntry } from './fab-context';
import type { FabActionsProps } from './fab.types';

/**
 * The actions written in the family. Those written straight in it are known
 * from the first render, the server's included, so the button is a menu button
 * in the page the reader first gets. Those behind a component of the
 * application are known once it mounts.
 */
export function useFabActions(children: ReactNode) {
  const actionsId = useId();
  const [registered, register] = useState<FabActionsEntry | null>(null);

  const written = Children.toArray(children).find(isActions)?.props;
  const id = written?.id ?? actionsId;
  const closeOnSelect = written?.closeOnSelect ?? true;
  const scrim = written?.scrim ?? false;
  const seen = written !== undefined;
  const first = useMemo(
    () => (seen ? { closeOnSelect, id, scrim } : null),
    [closeOnSelect, id, scrim, seen],
  );

  return { actions: registered ?? first, actionsId, register };
}

function isActions(child: ReactNode): child is ReactElement<FabActionsProps> {
  return isValidElement(child) && child.type === FabActions;
}
