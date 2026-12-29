import type { MessageFamily } from '../translator';
import type { Message } from '../types';

/** Every word `phone-field` writes on its own. */
export interface PhoneFieldMessages {
  /** The country button's name: the country in force and its calling code. */
  readonly country: Message<{ name: string; dial: string }>;
  /** Announced when a pasted international number moves the field to its country. */
  readonly countryDetected: Message<{ name: string; dial: string }>;
  /** The country list's row when the search matches no country. */
  readonly empty: Message;
  /** The heading of the countries the product put first. */
  readonly preferred: Message;
  /** The heading of every other country. */
  readonly allCountries: Message;
  /** The country list's search field. */
  readonly search: Message;
}

export const en: PhoneFieldMessages = {
  country: 'Country, {name} +{dial}',
  countryDetected: 'Country set to {name} +{dial}',
  empty: 'No country matches',
  preferred: 'Suggested',
  allCountries: 'All countries',
  search: 'Search country or code',
};

/**
 * The words `phone-field` writes on its own; pass it to `useMessages` or
 * `injectMessages` to write the same words in an element of your own.
 */
export const phoneFieldMessages: MessageFamily<'phoneField', PhoneFieldMessages> = {
  name: 'phoneField',
  base: en,
};
