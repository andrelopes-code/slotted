import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Stack } from '../stack';
import { Text } from '../typography';
import { Skeleton, SkeletonRegion, SkeletonText } from './index';

/**
 * A box that covers content has that content's own geometry: nothing around it
 * moves when the wait ends, whatever line height the page sets.
 */
describe('a placeholder that covers content', () => {
  it.each(['column', 'row'] as const)('moves nothing in a %s', (direction) => {
    const { container, rerender } = render(<Scene direction={direction} loading />);
    const loading = boxes(container);

    rerender(<Scene direction={direction} loading={false} />);

    expect(boxes(container)).toEqual(loading);
  });
});

interface SceneProps {
  direction: 'column' | 'row';
  loading: boolean;
}

function Scene({ direction, loading }: SceneProps) {
  return (
    <div style={{ fontSize: 16, inlineSize: 400, lineHeight: 1.75 }}>
      <SkeletonRegion loading={loading}>
        <div style={{ alignItems: 'start', display: 'flex', flexDirection: direction, gap: 8 }}>
          <Skeleton shape="circle" size="lg">
            <span data-box="" style={{ blockSize: 48, display: 'block', inlineSize: 48 }} />
          </Skeleton>
          <Skeleton>
            <span data-box="" style={{ fontSize: 12, lineHeight: 1.25 }}>
              Invoice 4821
            </span>
          </Skeleton>
          <Skeleton>
            <span data-box="" style={{ fontSize: 14, lineHeight: 1.25 }}>
              Paid in full
            </span>
          </Skeleton>
        </div>
      </SkeletonRegion>
    </div>
  );
}

function boxes(container: HTMLElement) {
  return [...container.querySelectorAll('[data-box]')].map((box) => {
    const { height, left, top, width } = box.getBoundingClientRect();
    return [left, top, width, height].map(Math.round);
  });
}

/**
 * Below a region's `delay` nothing is drawn, and nothing may move either. The
 * placeholders were withdrawn instead (`display: contents`), so a row whose
 * label held only a placeholder had no line at all for the first 200
 * milliseconds and grew when the placeholders appeared: the jump the delay
 * exists to prevent. While the region waits, every placeholder keeps the box
 * it is about to paint and paints nothing.
 */
describe('a region waiting out its delay', () => {
  it('reserves the boxes it is about to paint, and paints none of them', async () => {
    const { container } = render(
      <SkeletonRegion delay={200} loading>
        <div data-row="">
          <div data-label="">
            <Skeleton inlineSize="6rem" />
          </div>
          <div>
            <SkeletonText lines={2} />
          </div>
        </div>
      </SkeletonRegion>,
    );
    const row = container.querySelector<HTMLElement>('[data-row]')!;
    const waiting = row.getBoundingClientRect().height;
    const placeholder = container.querySelector<HTMLElement>('[data-label] [data-ui="skeleton"]')!;

    expect(getComputedStyle(placeholder).visibility).toBe('hidden');
    expect(placeholder.getAttribute('aria-hidden')).toBe('true');

    await expect
      .poll(() => container.querySelector('[data-part="region"][data-loading]'))
      .not.toBeNull();

    expect(getComputedStyle(placeholder).visibility).toBe('visible');
    expect(row.getBoundingClientRect().height).toBeCloseTo(waiting, 1);
  });
});

/**
 * A covered text drew its placeholder over its whole line box, leading and
 * all, so a title and a subtitle two pixels apart drew two bars two pixels
 * apart, where the words themselves stand clear of each other. The bar is the
 * text's capitals, in its own face and size, as a paragraph row draws it.
 */
describe('two covered texts on consecutive lines', () => {
  it('draw bars as far apart as their words', () => {
    render(
      <Stack gap={1}>
        <Skeleton loading>
          <Text data-probe="title">Tomás Rivera</Text>
        </Skeleton>
        <Skeleton loading>
          <Text data-probe="detail" size="sm">
            Invoice 4821, due 30 Nov
          </Text>
        </Skeleton>
      </Stack>,
    );

    const title = paintedBar(document.querySelector('[data-probe="title"]')!);
    const detail = paintedBar(document.querySelector('[data-probe="detail"]')!);

    expect(detail.top - title.bottom).toBeGreaterThanOrEqual(8);
    expect(title.bottom - title.top).toBeLessThan(
      document.querySelector('[data-probe="title"]')!.getBoundingClientRect().height,
    );
  });
});

/**
 * A text placeholder that covers a bare word painted the whole line box, so a
 * title over a subtitle drew two bars that touched. It keeps the word's width
 * and paints the bar a bare text placeholder paints: one cap, mid-line.
 */
describe('a text placeholder that covers a bare word', () => {
  it('paints the cap-tall bar of a bare one, centred in the line', () => {
    render(
      <div style={{ fontSize: 12, lineHeight: 1.3 }}>
        <Skeleton data-probe="covering" loading shape="text">
          Description
        </Skeleton>{' '}
        <Skeleton data-probe="bare" inlineSize="4rem" loading shape="text" />
      </div>,
    );

    const covering = document.querySelector<HTMLElement>('[data-probe="covering"]')!;
    const bare = document
      .querySelector<HTMLElement>('[data-probe="bare"]')!
      .getBoundingClientRect();
    const band = coverBand(covering);

    expect(getComputedStyle(covering).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    expect(band.bottom - band.top).toBeCloseTo(bare.height, 0);
    /* Centred in the line box, where a bare bar stands on the baseline: under a pixel apart. */
    expect(Math.abs(band.top - bare.top)).toBeLessThan(1);
    expect(covering.getBoundingClientRect().width).toBeGreaterThan(bare.width / 2);
  });

  it('leaves the leading between two stacked lines', () => {
    render(
      <div style={{ fontSize: 12, lineHeight: 1.3 }}>
        <div>
          <Skeleton data-probe="first" loading shape="text">
            Description
          </Skeleton>
        </div>
        <div style={{ fontSize: 11 }}>
          <Skeleton data-probe="second" loading shape="text">
            Category
          </Skeleton>
        </div>
      </div>,
    );

    const first = coverBand(document.querySelector<HTMLElement>('[data-probe="first"]')!);
    const second = coverBand(document.querySelector<HTMLElement>('[data-probe="second"]')!);

    expect(second.top - first.bottom).toBeGreaterThanOrEqual(4);
  });
});

/**
 * The band a covering text placeholder paints: its `::before`, placed in the
 * cover's padding box, or the whole cover.
 */
function coverBand(cover: HTMLElement): { top: number; bottom: number } {
  const box = cover.getBoundingClientRect();
  const band = getComputedStyle(cover, '::before');
  if (band.content === 'none' || band.content === 'normal') {
    return { top: box.top, bottom: box.bottom };
  }

  const rim = cover.clientTop;

  return {
    top: box.top + rim + parseFloat(band.top),
    bottom: box.bottom - rim - parseFloat(band.bottom),
  };
}

/** The box that paints a covered text's placeholder: the cover, or the text's own bar. */
function paintedBar(text: Element): { top: number; bottom: number } {
  const cover = text.parentElement!;
  if (getComputedStyle(cover).backgroundColor !== 'rgba(0, 0, 0, 0)') {
    const box = cover.getBoundingClientRect();

    return { top: box.top, bottom: box.bottom };
  }

  const box = text.getBoundingClientRect();
  const bar = getComputedStyle(text, '::before');

  return {
    top: box.top + parseFloat(bar.top),
    bottom: box.bottom - parseFloat(bar.bottom),
  };
}
