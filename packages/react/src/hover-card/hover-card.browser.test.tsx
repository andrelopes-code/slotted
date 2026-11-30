import { render, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { HoverCard, HoverCardContent, HoverCardTrigger } from './index';

afterEach(() => document.body.replaceChildren());

/**
 * A link inside a sentence wraps, and its box is the union of its lines: the
 * card was centered on that union and pointed at the empty middle of the
 * paragraph, between "Order" at the end of one line and "10248" at the start
 * of the next. It stands against the line nearest the side it opens on.
 */
describe('a card anchored to a link that wraps', () => {
  it.each(['bottom', 'top'] as const)(
    'stands against the line nearest its side (%s)',
    async (side) => {
      render(
        <p style={{ inlineSize: '20rem', marginBlock: '12rem', font: '16px/1.5 sans-serif' }}>
          <span style={{ display: 'inline-block', inlineSize: '15rem' }} />
          <HoverCard defaultOpen side={side}>
            <HoverCardTrigger href="#order">
              Order
              <br />
              10248
            </HoverCardTrigger>
            <HoverCardContent style={{ inlineSize: '6rem' }}>Shipped.</HoverCardContent>
          </HoverCard>
        </p>,
      );
      const trigger = document.querySelector<HTMLElement>('a[href="#order"]')!;
      const lines = [...trigger.getClientRects()].filter((line) => line.width > 0);
      const card = () => document.querySelector<HTMLElement>('[data-part="content"]');
      await waitFor(() => expect(card()?.closest('[data-positioned]')).not.toBeNull());

      /* The side it stands on, after a flip for want of room. */
      const placed = card()!.closest('[data-positioned]')!.getAttribute('data-side');
      const near = placed === 'bottom' ? lines.at(-1)! : lines[0]!;
      const middle = near.left + near.width / 2;
      const box = card()!.getBoundingClientRect();

      expect(lines.length).toBeGreaterThan(1);
      expect(middle).toBeGreaterThanOrEqual(box.left);
      expect(middle).toBeLessThanOrEqual(box.right);
    },
  );
});
