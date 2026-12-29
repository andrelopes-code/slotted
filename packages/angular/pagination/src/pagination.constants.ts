import { InjectionToken, inject } from '@angular/core';
import { inheritDefaults } from '@slotted/core';

export type PaginationPageReason = 'pointer' | 'keyboard' | 'programmatic';
export type PaginationPageSizeReason = 'select' | 'programmatic';
export type PaginationLive = 'polite' | 'off';

/** How many records a page holds when nothing states it: 20. */
export const PAGINATION_DEFAULT_PAGE_SIZE = 20;
/** The `pageSizeOptions` of a pagination when nothing states it: `[10, 20, 50, 100]`. */
export const PAGINATION_DEFAULT_PAGE_SIZE_OPTIONS = [10, 20, 50, 100];

export interface PaginationDefaults {
  boundaryCount?: number;
  defaultPageSize?: number;
  live?: PaginationLive;
  pageSizeOptions?: readonly number[];
  siblingCount?: number;
}

/**
 * The injection token that holds the defaults of every pagination; set them
 * with `providePaginationDefaults`.
 */
export const PAGINATION_DEFAULTS_TOKEN = new InjectionToken<PaginationDefaults>(
  'slotted pagination defaults',
  { providedIn: 'root', factory: (): PaginationDefaults => ({}) },
);

/**
 * An application decides once how wide its rows of pages are, how many items a
 * page holds, and whether a page change is announced. A paginator that states
 * any of those itself still wins: an explicit input is never overridden by the
 * token. Its words come from the language in force (`provideSlotted`).
 */
export function providePaginationDefaults(defaults: PaginationDefaults) {
  return {
    provide: PAGINATION_DEFAULTS_TOKEN,
    useFactory: (): PaginationDefaults =>
      inheritDefaults(
        inject(PAGINATION_DEFAULTS_TOKEN, { skipSelf: true, optional: true }),
        {},
        defaults,
      ),
  };
}

/**
 * Reads the defaults `providePaginationDefaults` set at this injector, for a
 * component that wraps a pagination.
 */
export function injectPaginationDefaults(): PaginationDefaults {
  return inject(PAGINATION_DEFAULTS_TOKEN);
}
