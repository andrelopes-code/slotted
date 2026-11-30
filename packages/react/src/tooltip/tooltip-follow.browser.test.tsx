import { render, waitFor } from '@testing-library/react';
import { userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import { Tooltip, TooltipArrow, TooltipContent, TooltipLayer, TooltipTrigger } from './index';
import type { TooltipFollowPointer } from './tooltip.types';

afterEach(async () => {
  await userEvent.unhover(document.body);
  document.body.replaceChildren();
});

/**
 * A trigger as wide as a row of a chart has no small point to stand a hint
 * against: centered on it, the hint stood 150 pixels from where the reader
 * was pointing. Following the pointer, it stands beside the pointer.
 */
function Bar({ follow }: { follow: TooltipFollowPointer }) {
  return (
    <div style={{ padding: '80px 0 0 20px' }}>
      <Tooltip followPointer={follow} openDelay={0}>
        <TooltipTrigger
          render={(props) => (
            <div {...props} style={{ inlineSize: 360, blockSize: 40 }} tabIndex={0}>
              Throughput, March
            </div>
          )}
        />
        <TooltipLayer>
          <TooltipContent>1,284 orders</TooltipContent>
          <TooltipArrow />
        </TooltipLayer>
      </Tooltip>
    </div>
  );
}

const trigger = () => document.querySelector<HTMLElement>('[tabindex="0"]')!;
const tip = () => document.querySelector<HTMLElement>('[data-ui="tooltip"] [data-part="content"]');
const middle = (element: HTMLElement) => {
  const box = element.getBoundingClientRect();
  return { x: box.left + box.width / 2, top: box.top, bottom: box.bottom };
};

async function opened() {
  await waitFor(() =>
    expect(document.querySelector('[data-ui="tooltip"][data-open]')).not.toBeNull(),
  );
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}

describe('a tooltip that follows the pointer', () => {
  it('stands at the pointer and moves with it', async () => {
    render(<Bar follow />);

    await userEvent.hover(trigger(), { position: { x: 300, y: 20 } });
    await opened();
    const first = middle(tip()!).x - trigger().getBoundingClientRect().left;
    await userEvent.hover(trigger(), { position: { x: 80, y: 20 } });
    await opened();
    const second = middle(tip()!).x - trigger().getBoundingClientRect().left;

    expect(first).toBeCloseTo(300, 0);
    expect(second).toBeCloseTo(80, 0);
  });

  it('takes the pointer across and the edge along under x', async () => {
    render(<Bar follow="x" />);

    await userEvent.hover(trigger(), { position: { x: 250, y: 30 } });
    await opened();
    const box = trigger().getBoundingClientRect();

    expect(middle(tip()!).x - box.left).toBeCloseTo(250, 0);
    expect(tip()!.getBoundingClientRect().bottom).toBeLessThanOrEqual(box.top);
  });

  it('holds the point it entered at under entry', async () => {
    render(<Bar follow="entry" />);

    await userEvent.hover(trigger(), { position: { x: 300, y: 20 } });
    await opened();
    await userEvent.hover(trigger(), { position: { x: 60, y: 20 } });
    await opened();

    expect(middle(tip()!).x - trigger().getBoundingClientRect().left).toBeCloseTo(300, 0);
  });

  it('stands against the trigger when focus opens it', async () => {
    render(<Bar follow />);

    trigger().focus();
    await opened();

    expect(middle(tip()!).x).toBeCloseTo(middle(trigger()).x, 0);
  });
});
