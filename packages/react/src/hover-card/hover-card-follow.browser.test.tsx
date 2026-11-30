import { render, waitFor } from '@testing-library/react';
import { userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import { Popover, PopoverContent, PopoverLayer, PopoverTrigger } from '../popover';
import { HoverCard, HoverCardContent, HoverCardTrigger } from './index';

afterEach(async () => {
  await userEvent.unhover(document.body);
  document.body.replaceChildren();
});

const frames = () =>
  new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
const middle = (element: Element) => {
  const box = element.getBoundingClientRect();
  return box.left + box.width / 2;
};

/**
 * A card over a wide target stood centered on it, far from where the reader
 * pointed. Under `followPointer="x"` it takes the pointer's position across
 * and the target's edge along, and it stays where it stood once the pointer
 * leaves the target for the card.
 */
describe('a hover card that follows the pointer', () => {
  it('stands at the pointer across the target, and holds there when the pointer leaves', async () => {
    render(
      <div style={{ padding: '20px 0 0 20px' }}>
        <HoverCard followPointer="x" openDelay={0} side="bottom">
          <HoverCardTrigger
            href="#route"
            style={{ display: 'block', inlineSize: 360, blockSize: 40 }}
          >
            Route Rotterdam to Lyon
          </HoverCardTrigger>
          <HoverCardContent style={{ inlineSize: '8rem' }}>18 pallets</HoverCardContent>
        </HoverCard>
      </div>,
    );
    const trigger = document.querySelector<HTMLElement>('a[href="#route"]')!;
    const card = () => document.querySelector<HTMLElement>('[data-part="content"]');
    const left = trigger.getBoundingClientRect().left;

    await userEvent.hover(trigger, { position: { x: 260, y: 20 } });
    await waitFor(() => expect(card()?.closest('[data-positioned]')).not.toBeNull());
    await frames();
    const at = middle(card()!) - left;
    await userEvent.hover(document.body, { position: { x: 5, y: 5 } });
    await frames();

    expect(at).toBeCloseTo(260, 0);
    expect(card()!.getBoundingClientRect().top).toBeGreaterThanOrEqual(
      trigger.getBoundingClientRect().bottom,
    );
  });
});

describe('a popover that opens at the press', () => {
  it('stands at the point the trigger was pressed under entry', async () => {
    render(
      <div style={{ padding: '20px 0 0 20px' }}>
        <Popover followPointer="entry">
          <PopoverTrigger
            render={(props) => (
              <button {...props} style={{ inlineSize: 360, blockSize: 40 }} type="button">
                Canvas
              </button>
            )}
          />
          <PopoverLayer>
            <PopoverContent style={{ inlineSize: '8rem' }}>Add a note here</PopoverContent>
          </PopoverLayer>
        </Popover>
      </div>,
    );
    const trigger = document.querySelector<HTMLElement>('button')!;

    await userEvent.click(trigger, { position: { x: 90, y: 20 } });
    const panel = () => document.querySelector<HTMLElement>('[data-part="content"]');
    await waitFor(() => expect(panel()?.closest('[data-positioned]')).not.toBeNull());
    await frames();

    /* The press position is measured from the button's padding box, inside its border. */
    const origin = trigger.getBoundingClientRect().left + trigger.clientLeft;

    expect(middle(panel()!) - origin).toBeCloseTo(90, 0);
  });
});
