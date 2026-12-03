import { afterEach, describe, expect, it, vi } from 'vitest';

import { observeToastPile, pileIndices } from './pile';

describe('pileIndices', () => {
  it('counts each message over the messages that stay', () => {
    expect(pileIndices([false, true, false, false])).toEqual([0, 1, 1, 2]);
  });

  it('gives a leaving front message the place the next one takes', () => {
    expect(pileIndices([true, false])).toEqual([0, 0]);
  });
});

/** jsdom lays nothing out: each message is given its own height. */
describe('observeToastPile', () => {
  afterEach(() => {
    document.body.replaceChildren();
    vi.restoreAllMocks();
  });

  it('places every message that stays, and none at the leaving one', () => {
    const region = build([40, 60, 30]);
    const items = [...region.querySelectorAll<HTMLElement>('[data-part="item"]')];
    items[1]?.style.setProperty('--slotted-toast-stack-offset', '52px');

    const stop = observeToastPile(region, [false, true, false]);

    expect(offsets(items)).toEqual(['0px', '52px', '52px']);
    expect(region.style.getPropertyValue('--slotted-toast-front-height')).toBe('40px');
    expect(region.style.getPropertyValue('--slotted-toast-stack-height')).toBe('82px');
    stop();
  });

  function build(heights: number[]): HTMLElement {
    const region = document.createElement('section');
    const list = document.createElement('ol');
    list.dataset['part'] = 'list';
    list.style.rowGap = '12px';
    for (const height of heights) {
      const item = document.createElement('li');
      item.dataset['part'] = 'item';
      vi.spyOn(item, 'getBoundingClientRect').mockReturnValue(
        DOMRect.fromRect({ width: 300, height }),
      );
      list.append(item);
    }
    region.append(list);
    document.body.append(region);

    return region;
  }

  function offsets(items: HTMLElement[]): string[] {
    return items.map((item) => item.style.getPropertyValue('--slotted-toast-stack-offset'));
  }
});
