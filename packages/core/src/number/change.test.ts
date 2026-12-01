import { describe, expect, it } from 'vitest';

import { formatChange } from './change';

describe('formatChange', () => {
  it('writes a fall with the minus sign, a rise with the plus, nought with neither', () => {
    expect(formatChange(-0.073, 'en-US', true)).toBe('−7.3%');
    expect(formatChange(0.124, 'en-US', true)).toBe('+12.4%');
    expect(formatChange(0, 'en-US', true)).toBe('0%');
  });

  it('reads a decimal as it is, and takes the options over its own', () => {
    expect(formatChange(-3, 'en-US', false)).toBe('−3');
    expect(formatChange(0.12345, 'en-US', true, { maximumFractionDigits: 2 })).toBe('+12.35%');
  });

  // language: pt-BR
  it('writes the locale’s digits and separators', () => {
    expect(formatChange(-0.032, 'pt-BR', true)).toBe('−3,2%');
  });
  // language: en-US
});
