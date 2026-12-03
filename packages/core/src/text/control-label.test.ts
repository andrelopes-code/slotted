import { afterEach, describe, expect, it } from 'vitest';

import { controlLabel } from './control-label';

describe('controlLabel', () => {
  afterEach(() => {
    document.body.replaceChildren();
  });

  it('reads the element aria-labelledby names', () => {
    document.body.innerHTML =
      '<span id="name">Loading dock</span><button aria-labelledby="name"></button>';

    expect(controlLabel(document.querySelector('button'))).toBe('Loading dock');
  });

  it('reads the label of a field', () => {
    document.body.innerHTML = '<label for="accounts">Accounts</label><input id="accounts">';

    expect(controlLabel(document.querySelector('input'))).toBe('Accounts');
  });

  it('falls back to aria-label, and to nothing', () => {
    document.body.innerHTML = '<input aria-label="Owners"><input>';
    const [named, bare] = document.querySelectorAll('input');

    expect(controlLabel(named!)).toBe('Owners');
    expect(controlLabel(bare!)).toBe('');
    expect(controlLabel(null)).toBe('');
  });
});
