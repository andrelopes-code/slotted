import { render, screen } from '@testing-library/react';
import type { CSSProperties } from 'react';
import { describe, expect, it } from 'vitest';

import { Card, CardBody } from '../card';
import { Loader } from './loader';
import { ProgressBar } from './progress-bar';
import { ProgressCircle } from './progress-circle';

/** Properties Chrome animates on the compositor, away from the main thread. */
const COMPOSITED = new Set([
  'translate',
  'scale',
  'rotate',
  'transform',
  'opacity',
  'offset',
  'computedOffset',
  'easing',
  'composite',
]);

/* The theme's motion tokens, which the test document does not load. */
const MOTION = {
  '--slotted-duration-loop-slow': '2s',
  '--slotted-easing-standard': 'ease',
} as CSSProperties;

const block = (milliseconds: number) => {
  const end = performance.now() + milliseconds;
  while (performance.now() < end) {
    /* A long task: the main thread does nothing else. */
  }
};

/**
 * The indeterminate bar is the sign that the page is busy, so it keeps moving
 * while the main thread is. Moved by its inset and its width it needed a
 * layout every frame and stood still under any long task.
 */
describe('an indeterminate bar', () => {
  it('animates only what the compositor runs', () => {
    render(
      <div style={MOTION}>
        <ProgressBar label="Refreshing" />
      </div>,
    );
    const indicator = document.querySelector('[data-part="indicator"]') as HTMLElement;
    const [animation] = indicator.getAnimations();
    const properties = new Set(
      (animation?.effect as KeyframeEffect).getKeyframes().flatMap((frame) => Object.keys(frame)),
    );

    expect([...properties].filter((name) => !COMPOSITED.has(name))).toEqual([]);
    expect(properties.has('translate')).toBe(true);
  });

  it('keeps travelling through a long task', async () => {
    render(
      <div style={MOTION}>
        <ProgressBar label="Refreshing" />
      </div>,
    );
    const indicator = document.querySelector('[data-part="indicator"]') as HTMLElement;
    const [animation] = indicator.getAnimations();
    await animation!.ready;
    const before = Number(animation!.currentTime);

    block(500);
    // Chromium 161 can stamp the first frame after a task with the time before it.
    await new Promise((resolve) => requestAnimationFrame(resolve));
    await new Promise((resolve) => requestAnimationFrame(resolve));

    expect(Number(animation!.currentTime) - before).toBeGreaterThan(400);
  });
});

describe('a compact bar in a table cell', () => {
  it('draws the value alone at the end over a hairline track, named by its hidden label', () => {
    const { container } = render(
      <div style={{ inlineSize: 160 }}>
        <ProgressBar hideLabel label="Seats used" max={50} showValue size="sm" value={42} />
      </div>,
    );
    const root = container.querySelector<HTMLElement>('[data-ui="progress-indicator"]')!;
    const label = root.querySelector<HTMLElement>('[data-part="label"]');
    const value = root.querySelector<HTMLElement>('[data-part="value"]')!;
    const track = root.querySelector<HTMLElement>('[data-part="track"]')!;
    const bar = screen.getByRole('progressbar', { name: 'Seats used' });

    expect(bar).toBe(root);
    expect(label === null || label.getBoundingClientRect().width <= 1).toBe(true);
    expect(track.getBoundingClientRect().height).toBe(4);
    expect(value.getBoundingClientRect().right).toBeCloseTo(track.getBoundingClientRect().right, 0);
    expect(value.getBoundingClientRect().bottom).toBeLessThanOrEqual(
      track.getBoundingClientRect().top,
    );
  });
});

/**
 * The withheld indicator draws no box and stands in no accessibility tree. The
 * root's own `display` outranked the rule that withholds it.
 */
describe('an indicator that is not loading', () => {
  it.each([
    ['bar', <ProgressBar key="bar" label="Refreshing" loading={false} />],
    [
      'edge bar',
      <ProgressBar key="edge" label="Refreshing" loading={false} placement="edge-start" />,
    ],
    ['ring', <ProgressCircle key="ring" label="Refreshing" loading={false} />],
    ['loader', <Loader key="loader" label="Refreshing" loading={false} />],
  ])('draws nothing: %s', (_, indicator) => {
    render(indicator);

    const root = document.querySelector('[data-ui="progress-indicator"]')!;

    expect(getComputedStyle(root).display).toBe('none');
  });
});

/**
 * The travelling wave of an unknown wait stopped on the track's end: the
 * easing carried it the last pixels for half the pass, and a sliver and then
 * a dot stood on the end until the next pass began at the start. It ends past
 * the end and paints nothing once it has left.
 */
describe('the travelling wave of an unknown wait', () => {
  it('has left the track before the pass ends', async () => {
    render(
      <div style={{ ...MOTION, '--slotted-duration-loop': '1s' } as CSSProperties}>
        <ProgressBar label="Preparing your export" size="lg" wave />
      </div>,
    );
    const find = () =>
      document
        .getAnimations()
        .find(
          (animation) =>
            (animation as CSSAnimation).animationName === 'slotted-progress-indicator-travel',
        );
    await expect.poll(find).toBeDefined();
    const travel = find()!;
    const duration = Number(travel.effect!.getTiming().duration);
    travel.pause();
    travel.currentTime = duration * 0.9;

    const path = document.querySelector('[data-part="indicator"] path')!;

    expect(Number(getComputedStyle(path).strokeOpacity)).toBe(0);
  });
});

/**
 * WebKit clips both axes of a box with rounded corners, though only one of them
 * is `clip`: the crests came out sliced at the height of the track.
 */
describe('the track of a wave', () => {
  it('has square corners, and a remaining track with round ones', () => {
    render(<ProgressBar label="Rendering the report" value={62} wave />);
    const track = document.querySelector('[data-part="track"]')!;

    expect(getComputedStyle(track).overflowY).toBe('visible');
    expect(getComputedStyle(track).borderTopLeftRadius).toBe('0px');
    expect(getComputedStyle(track, '::before').borderTopLeftRadius).not.toBe('0px');
  });

  it('clips the travelling bar to its own corners where nothing is taller than it', () => {
    render(<ProgressBar label="Preparing your export" />);
    const track = document.querySelector('[data-part="track"]')!;

    expect(getComputedStyle(track).overflow).toBe('clip');
    expect(getComputedStyle(track).borderTopLeftRadius).not.toBe('0px');
  });
});

/**
 * The buffer was the track's own ground, showing between the fill and the
 * remaining track: the remaining track's rounded start bit into it, so the
 * buffer ended in a hollow curve. It is a bar of its own, rounded outward,
 * with the track's air between it and the rest.
 */
describe('a buffered bar', () => {
  it('draws the buffer as a bar of its own, ending one gap before the track', () => {
    render(<ProgressBar buffer={60} label="Processing uploaded pages" size="lg" value={34} />);
    const track = document.querySelector('[data-part="track"]') as HTMLElement;
    const buffer = track.querySelector('[data-part="buffer"]') as HTMLElement | null;

    expect(buffer).not.toBeNull();
    expect(getComputedStyle(track).backgroundColor).toBe('rgba(0, 0, 0, 0)');
    expect(getComputedStyle(buffer!).borderTopRightRadius).toBe(
      getComputedStyle(track).borderTopRightRadius,
    );
    const end = buffer!.getBoundingClientRect().right - track.getBoundingClientRect().left;
    expect(end / track.getBoundingClientRect().width).toBeCloseTo(0.6, 2);
  });
});

/**
 * A bar on the edge of a card stood square over the card's rounded corners:
 * the card does not clip, and a strip a few pixels tall cannot take the
 * card's radius, which the browser scales down to half the strip. The bar
 * cuts its own ends to the card's corners.
 */
describe('a bar on the edge of a rounded card', () => {
  it.each(['edge-start', 'edge-end'] as const)(
    'keeps its ends inside the corners: %s',
    (placement) => {
      render(
        <div style={{ ['--slotted-card-radius' as string]: '16px', inlineSize: 320 }}>
          <Card>
            <ProgressBar label="Refreshing" placement={placement} />
            <CardBody>Orders</CardBody>
          </Card>
        </div>,
      );
      const bar = document.querySelector<HTMLElement>('[data-ui="progress-indicator"]')!;
      bar.style.pointerEvents = 'auto';
      const card = document.querySelector('[data-ui="card"]')!.getBoundingClientRect();
      const strip = bar.getBoundingClientRect();
      const y = placement === 'edge-start' ? strip.top + 0.5 : strip.bottom - 0.5;
      const at = (x: number) => bar.contains(document.elementFromPoint(x, y));

      expect(at(card.left + 1), 'outside the start corner').toBe(false);
      expect(at(card.right - 1), 'outside the end corner').toBe(false);
      expect(at(card.left + card.width / 2), 'the middle of the edge').toBe(true);
    },
  );

  it('keeps square ends on a box that states no radius', () => {
    render(
      <div style={{ position: 'relative', inlineSize: 320, blockSize: 80 }}>
        <ProgressBar label="Refreshing" placement="edge-start" />
      </div>,
    );
    const bar = document.querySelector<HTMLElement>('[data-ui="progress-indicator"]')!;
    bar.style.pointerEvents = 'auto';
    const strip = bar.getBoundingClientRect();

    expect(bar.contains(document.elementFromPoint(strip.left + 0.5, strip.top + 0.5))).toBe(true);
  });
});

/**
 * A theme that rounds nothing drew the loader as a soft shape on a disc. Its
 * large radius at nought gives it the straight-sided sequence, a square
 * container that holds still, and the four-point star at rest.
 */
describe('a loader under a theme that rounds nothing', () => {
  it.each([
    ['0px', true],
    ['8px', false],
  ] as const)('at a large radius of %s draws corners: %s', (radius, sharp) => {
    render(
      <div
        style={
          {
            ...MOTION,
            '--slotted-easing-emphasized': 'ease',
            '--slotted-radius-lg': radius,
          } as CSSProperties
        }
      >
        <Loader contained label="Signing you in" />
      </div>,
    );
    const track = getComputedStyle(document.querySelector('[data-part="track"]')!);
    const shape = getComputedStyle(document.querySelector('[data-part="indicator"]')!);

    expect(track.borderTopLeftRadius === '0px').toBe(sharp);
    expect(track.animationName === 'none').toBe(sharp);
    expect(shape.animationName.includes('slotted-loader-morph-sharp')).toBe(sharp);
    expect(shape.animationName.includes('slotted-loader-drift')).toBe(sharp);
  });
});
