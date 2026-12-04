import { createEnvironmentInjector, EnvironmentInjector } from '@angular/core';
import type { InjectionToken, Provider } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { ACCORDION_DEFAULTS, provideAccordionDefaults } from '@slotted/angular/accordion';
import { ALERT_DEFAULTS, provideAlertDefaults } from '@slotted/angular/alert';
import { BUTTON_DEFAULTS_TOKEN, provideButtonDefaults } from '@slotted/angular/button';
import { CARD_DEFAULTS, provideCardDefaults } from '@slotted/angular/card';
import {
  INLINE_MESSAGE_DEFAULTS,
  provideInlineMessageDefaults,
} from '@slotted/angular/inline-message';
import { provideSelectDefaults, SELECT_DEFAULTS } from '@slotted/angular/select';
import { describe, expect, it } from 'vitest';

/*
 * One family per shape the providers were written in before they inherited:
 * a spread over the fallback, a value with no fallback, one field at a time,
 * a literal fallback, and a nested table.
 */
describe('a defaults provider inside another', () => {
  it.each(cases())('$family keeps the axes of the outer provider', (entry) => {
    const inner = nested(entry.outer, entry.inner);

    const value = inner.get(entry.token as InjectionToken<object>);

    expect(value).toMatchObject(entry.expected);
  });

  it('merges the prefixes of an inline message over those of the outer provider', () => {
    const inner = nested(
      provideInlineMessageDefaults({ prefixes: { danger: 'Failure:' } }),
      provideInlineMessageDefaults({ prefixes: { warning: 'Caution:' } }),
    );

    const value = inner.get(INLINE_MESSAGE_DEFAULTS);

    expect(value.prefixes).toMatchObject({ danger: 'Failure:', warning: 'Caution:' });
  });

  it('lays an inner provider over the fallback when no provider is above', () => {
    const inner = nested([], provideSelectDefaults({ size: 'sm' }));

    const value = inner.get(SELECT_DEFAULTS);

    expect(value).toMatchObject({ size: 'sm', variant: 'outline' });
  });
});

interface Case {
  family: string;
  token: unknown;
  outer: Provider;
  inner: Provider;
  expected: object;
}

/* A function, so the table can sit below the test that reads it. */
function cases(): Case[] {
  return [
    {
      family: 'select',
      token: SELECT_DEFAULTS,
      outer: provideSelectDefaults({ variant: 'subtle' }),
      inner: provideSelectDefaults({ size: 'sm' }),
      expected: { variant: 'subtle', size: 'sm' },
    },
    {
      family: 'button',
      token: BUTTON_DEFAULTS_TOKEN,
      outer: provideButtonDefaults({ variant: 'outline' }),
      inner: provideButtonDefaults({ size: 'sm' }),
      expected: { variant: 'outline', size: 'sm' },
    },
    {
      family: 'alert',
      token: ALERT_DEFAULTS,
      outer: provideAlertDefaults({ tone: 'danger' }),
      inner: provideAlertDefaults({ live: 'off' }),
      expected: { tone: 'danger', live: 'off' },
    },
    {
      family: 'card',
      token: CARD_DEFAULTS,
      outer: provideCardDefaults({ fill: 'elevated' }),
      inner: provideCardDefaults({ size: 'sm' }),
      expected: { fill: 'elevated', size: 'sm' },
    },
    {
      family: 'accordion',
      token: ACCORDION_DEFAULTS,
      outer: provideAccordionDefaults({ multiple: true }),
      inner: provideAccordionDefaults({ size: 'sm' }),
      expected: { multiple: true, size: 'sm' },
    },
  ];
}

function nested(outer: Provider | Provider[], inner: Provider): EnvironmentInjector {
  TestBed.configureTestingModule({ providers: [outer] });

  return createEnvironmentInjector([inner], TestBed.inject(EnvironmentInjector));
}
