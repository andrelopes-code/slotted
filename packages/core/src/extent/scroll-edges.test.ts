import { afterEach, describe, expect, it } from 'vitest';

import { watchScrollEdges } from './scroll-edges';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('watchScrollEdges', () => {
  it('writes nothing while the content fits', () => {
    const band = mount({ client: 300, scroll: 300, left: 0 });

    const stop = watchScrollEdges(band);

    expect(band.hasAttribute('data-scrollable')).toBe(false);
    stop();
  });

  it.each([
    [0, 'end'],
    [100, 'start end'],
    [300, 'start'],
    [-100, 'start end'],
  ])('at %s px of 300 to scroll, writes "%s"', (left, edges) => {
    const band = mount({ client: 300, scroll: 600, left });

    const stop = watchScrollEdges(band);

    expect(band.getAttribute('data-scrollable')).toBe(edges);
    stop();
  });

  it('follows a scroll, and takes the attribute away once stopped', () => {
    const band = mount({ client: 300, scroll: 600, left: 0 });
    const stop = watchScrollEdges(band);

    Object.defineProperty(band, 'scrollLeft', { configurable: true, value: 300 });
    band.dispatchEvent(new Event('scroll'));

    expect(band.getAttribute('data-scrollable')).toBe('start');

    stop();

    expect(band.hasAttribute('data-scrollable')).toBe(false);
  });
});

function mount({ client, scroll, left }: { client: number; scroll: number; left: number }) {
  const band = document.createElement('div');
  document.body.append(band);
  Object.defineProperty(band, 'clientWidth', { configurable: true, value: client });
  Object.defineProperty(band, 'scrollWidth', { configurable: true, value: scroll });
  Object.defineProperty(band, 'scrollLeft', { configurable: true, value: left });

  return band;
}
