import { computed, effect, linkedSignal, signal } from '@angular/core';
import type { Signal } from '@angular/core';
import { getLiveAnnouncer } from '@slotted/core/live-announcer';
import { countryOfLocale, phoneCountries, splitInternational, toE164 } from '@slotted/core/phone';
import type { CountryCode } from '@slotted/core/phone';
import { createControllable } from '@slotted/core/state';
import type { ChangeReason, ChangeRequest } from '@slotted/core/state';

export interface PhoneNumberOptions {
  readonly country: Signal<CountryCode | undefined>;
  readonly value: Signal<string | undefined>;
  readonly locale: Signal<string>;
  /** The announcement after a pasted number moved the field to its country. */
  readonly detected: (name: string, dial: string) => string;
  readonly emitValue: (request: ChangeRequest<string>) => void;
  /** The number of a request nobody refused. */
  readonly valueChanged: (value: string) => void;
  readonly emitCountry: (request: ChangeRequest<CountryCode>) => void;
  /** The country of a request nobody refused. */
  readonly countryChanged: (country: CountryCode) => void;
}

export type PhoneNumberState = ReturnType<typeof createPhoneNumberState>;

/**
 * The number and its country, in signals. The number is held in E.164 and
 * the field shows its national digits under the country's mask; a change of
 * country keeps the digits and writes them under the new code, and a paste
 * that starts with + or 00 moves the field to the country it belongs to.
 * Runs in an injection context.
 */
export function createPhoneNumberState(options: PhoneNumberOptions) {
  const { country, value } = options;
  const ownValue = linkedSignal({ source: value, computation: () => '' });
  const ownCountry = signal<CountryCode>('US');
  /* The digits as typed: `+551` does not parse yet, and a trunk 0 leaves the E.164 form. */
  const draft = signal('');

  /* A number carries its own country: an owned value set to +44 … moves the field to GB. */
  const held = computed(() => value() ?? ownValue());
  const split = computed(() => splitInternational(held(), country() ?? ownCountry()));
  const inForce = computed(() => country() ?? split()?.country ?? ownCountry());
  const national = computed(() => {
    const typed = draft();
    if (typed !== '' && toE164(inForce(), typed) === held()) return typed;

    return split()?.national ?? '';
  });

  /* The country stays when the number is erased. */
  effect(() => {
    const found = split();
    if (country() === undefined && found !== null) ownCountry.set(found.country);
  });

  function start(defaultValue: string | undefined, defaultCountry: CountryCode | undefined) {
    ownValue.set(defaultValue ?? '');
    ownCountry.set(defaultCountry ?? countryOfLocale(options.locale()));
  }

  function requestValue(next: string, reason: ChangeReason, source: unknown) {
    const state = createControllable<string>({
      controlled: value(),
      initial: held(),
      onRequest: options.emitValue,
      onChange: options.valueChanged,
    });
    if (state.request(next, reason, source)) ownValue.set(next);
  }

  /** Asks for a country; true unless the consumer cancelled, whoever owns the value. */
  function requestCountry(next: CountryCode, reason: ChangeReason, source: unknown): boolean {
    let cancelled = false;
    const state = createControllable<CountryCode>({
      controlled: country(),
      initial: inForce(),
      onRequest: (request) => {
        options.emitCountry(request);
        cancelled = request.cancelled;
      },
      onChange: options.countryChanged,
    });
    if (state.request(next, reason, source)) ownCountry.set(next);

    return !cancelled;
  }

  function chooseCountry(next: CountryCode, reason: ChangeReason, source: unknown) {
    if (next === inForce() || !requestCountry(next, reason, source)) return;

    const digits = national();
    if (digits !== '') requestValue(toE164(next, digits), 'programmatic', source);
  }

  function typeNational(digits: string, reason: ChangeReason, source: unknown) {
    draft.set(digits);
    requestValue(toE164(inForce(), digits), reason, source);
  }

  /** Reads a pasted international number; returns whether it took the paste. */
  function paste(text: string, source: unknown, document: Document): boolean {
    const found = splitInternational(text, inForce());
    if (found === null) return false;

    if (found.country !== inForce() && requestCountry(found.country, 'keyboard', source)) {
      const named = phoneCountries(options.locale(), [found.country])[0];
      if (named !== undefined) {
        getLiveAnnouncer(document).announce(options.detected(named.name, named.dial));
      }
    }
    draft.set(found.national);
    requestValue(toE164(found.country, found.national), 'keyboard', source);

    return true;
  }

  /** A form's value, written from outside: owned, and no request. */
  function write(next: string) {
    draft.set('');
    ownValue.set(next);
  }

  return { chooseCountry, country: inForce, national, paste, start, typeNational, write };
}
