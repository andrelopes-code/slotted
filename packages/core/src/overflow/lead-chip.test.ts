import { describe, expect, it } from 'vitest';

import { leadChipRoom } from './lead-chip';

/** A chip of a given width whose label holds `text` wide and shows `shown` of it. */
function chip(width: number, shown: number, text: number, ch = 7) {
  const row = document.createElement('span');
  const unit = document.createElement('span');
  const label = document.createElement('span');
  label.dataset['part'] = 'label';
  label.setAttribute('data-part-label', '');
  unit.append(label);
  row.append(unit);
  unit.getBoundingClientRect = () => ({ width }) as DOMRect;
  Object.defineProperty(label, 'clientWidth', { value: shown });
  Object.defineProperty(label, 'scrollWidth', { value: text });
  const append = label.append.bind(label);
  label.append = (...nodes) => {
    for (const node of nodes) {
      if (node instanceof HTMLElement)
        node.getBoundingClientRect = () => ({ width: 3 * ch }) as DOMRect;
    }
    append(...nodes);
  };

  return { row, unit };
}

describe('leadChipRoom', () => {
  it('counts a long first chip at three characters and the rest of the chip', () => {
    /* 240 drawn, 200 of it the label: the rest is 40, three characters 21. */
    expect(leadChipRoom(chip(240, 200, 600).unit)).toBe(61);
  });

  it('counts a short first chip at its own width', () => {
    expect(leadChipRoom(chip(56, 16, 16).unit)).toBe(56);
  });

  it('leaves every other chip to be measured as drawn', () => {
    const { row } = chip(240, 200, 600);
    const second = document.createElement('span');
    row.append(second);

    expect(leadChipRoom(second)).toBeUndefined();
  });
});
