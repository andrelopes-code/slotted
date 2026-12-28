import { createContext, useContext } from 'react';

/** Closes the sheet of `TabBarMore` with the reason `select`: a destination was chosen. */
export type CloseSheet = (source?: unknown) => void;

export const TabBarSheetContext = createContext<CloseSheet | undefined>(undefined);

/** Closes the sheet around a destination; `undefined` for one that stands in the bar. */
export function useCloseSheet(): CloseSheet | undefined {
  return useContext(TabBarSheetContext);
}
