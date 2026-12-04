import { describe, expect, it } from 'vitest';

import { inheritDefaults } from './defaults';

interface Axes {
  size: 'sm' | 'md';
  variant: 'outline' | 'subtle';
  filter: (() => boolean) | null;
}

const FALLBACK: Axes = { size: 'md', variant: 'outline', filter: () => true };

describe('inheritDefaults', () => {
  it('lays the stated axes over the fallback when no provider is above', () => {
    const merged = inheritDefaults<Axes>(null, FALLBACK, { size: 'sm' });

    expect(merged).toEqual({ ...FALLBACK, size: 'sm' });
  });

  it('keeps the axes of the provider above that this one does not name', () => {
    const outer = inheritDefaults<Axes>(null, FALLBACK, { variant: 'subtle' });

    const inner = inheritDefaults<Axes>(outer, FALLBACK, { size: 'sm' });

    expect(inner).toEqual({ ...FALLBACK, size: 'sm', variant: 'subtle' });
  });

  it('inherits an axis stated as undefined and keeps one stated as null', () => {
    const outer = inheritDefaults<Axes>(null, FALLBACK, { variant: 'subtle' });

    const inner = inheritDefaults<Axes>(outer, FALLBACK, {
      variant: undefined as unknown as Axes['variant'],
      filter: null,
    });

    expect(inner.variant).toBe('subtle');
    expect(inner.filter).toBeNull();
  });

  it('leaves the provider above untouched', () => {
    const outer = inheritDefaults<Axes>(null, FALLBACK, { variant: 'subtle' });

    inheritDefaults<Axes>(outer, FALLBACK, { variant: 'outline' });

    expect(outer.variant).toBe('subtle');
  });
});
