import { render, screen } from '@testing-library/react';
import type { CSSProperties } from 'react';
import { describe, expect, it } from 'vitest';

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
