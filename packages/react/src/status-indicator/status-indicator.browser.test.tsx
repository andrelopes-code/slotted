import { render } from '@testing-library/react';
import type { CSSProperties } from 'react';
import { describe, expect, it } from 'vitest';

import { atPixelRatio, inkSpan, paint } from '../test/ink';
import { StatusIndicator } from './index';

describe('the dot at a root other than 16px', () => {
  it.each(['sm', 'md', 'lg'] as const)('measures whole pixels at a 14px root, size %s', (size) => {
    document.documentElement.style.fontSize = '14px';
    try {
      const { container } = render(
        <StatusIndicator size={size} status="neutral">
          Open
        </StatusIndicator>,
      );
      const mark = getComputedStyle(container.querySelector('[data-part="mark"]')!);

      expect(Number.isInteger(parseFloat(mark.inlineSize)), mark.inlineSize).toBe(true);
      expect(Number.isInteger(parseFloat(mark.blockSize)), mark.blockSize).toBe(true);
    } finally {
      document.documentElement.style.fontSize = '';
    }
  });
});

/**
 * The pulse grows from the dot's own center. A disc scaled behind the mark
 * was a layer of its own, snapped to the pixel apart from the dot, and its
 * wave stood half a pixel off the dot's center as it grew.
 */
describe('the pulse of a dot', () => {
  it.each([1, 2])("shares the dot's center at a pixel ratio of %s", async (ratio) => {
    const { container } = render(
      <div
        style={
          {
            padding: 24,
            '--slotted-duration-loop-slow': '1.6s',
            '--slotted-easing-enter': 'ease-out',
          } as CSSProperties
        }
      >
        <StatusIndicator pulse status="info">
          <span style={{ visibility: 'hidden' }}>Reindexing</span>
        </StatusIndicator>
      </div>,
    );
    const mark = container.querySelector('[data-part="mark"]') as HTMLElement;
    const pulses = () =>
      document
        .getAnimations()
        .filter(
          (animation) =>
            (animation as CSSAnimation).animationName === 'slotted-status-indicator-pulse',
        );
    await expect.poll(() => pulses().length).toBeGreaterThan(0);
    for (const animation of pulses()) {
      animation.pause();
      animation.currentTime = 300;
    }

    const offset = await atPixelRatio(ratio, async () => {
      const painted = await paint();
      const box = mark.getBoundingClientRect();
      const area = new DOMRect(box.left - 12, box.top - 12, box.width + 24, box.height + 24);

      return inkSpan(painted, area).center - (box.top + box.bottom) / 2;
    });

    expect(Math.abs(offset)).toBeLessThanOrEqual(0.26);
  });
});
