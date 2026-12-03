import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { userEvent } from 'vitest/browser';

import { Cascader } from './index';

interface Place {
  readonly id: string;
  readonly name: string;
  readonly children?: readonly Place[];
}

const PLACES: readonly Place[] = Array.from({ length: 12 }, (_, index) => ({
  id: `p${String(index)}`,
  name: `Place ${String(index)}`,
  children: [{ id: `p${String(index)}-a`, name: `Dock ${String(index)}` }],
}));

const hierarchy = {
  getChildren: (place: Place) => place.children,
  getKey: (place: Place) => place.id,
  getLabel: (place: Place) => place.name,
  nodes: PLACES,
};

describe('a cascader far down a page', () => {
  /* The active node was brought into view with `scrollIntoView`, which scrolls
     every ancestor, and on the first open it ran before the surface was
     placed: every cascader below the fold sent the page to its top. */
  it('opens without moving the page', async () => {
    render(
      <div>
        <div style={{ blockSize: 2400 }} />
        <Cascader aria-label="Place" defaultValue="p9-a" presentation="popover" {...hierarchy} />
        <div style={{ blockSize: 2400 }} />
      </div>,
    );
    const trigger = screen.getByRole('combobox', { name: 'Place' });
    trigger.scrollIntoView({ block: 'center' });
    const before = window.scrollY;

    await userEvent.click(trigger);
    await expect
      .poll(() =>
        document.querySelector(
          '[data-ui-cascader] [role="tree"], [data-ui-cascader][data-part-surface]',
        ),
      )
      .not.toBeNull();
    await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

    expect(window.scrollY).toBe(before);
  });
});

describe('an open cascader', () => {
  /* The room the placement reports sizes the window, and the window resized
     inside the resize observer's own delivery: every open reported "ResizeObserver
     loop completed with undelivered notifications" twice. */
  it('sizes its window without a resize loop', async () => {
    const loops: string[] = [];
    const listen = (event: ErrorEvent) => {
      if (event.message.includes('ResizeObserver loop')) loops.push(event.message);
    };
    window.addEventListener('error', listen);
    try {
      render(<Cascader aria-label="Place" presentation="popover" {...hierarchy} />);
      await userEvent.click(screen.getByRole('combobox', { name: 'Place' }));
      await new Promise((resolve) => setTimeout(resolve, 500));

      expect(loops).toEqual([]);
    } finally {
      window.removeEventListener('error', listen);
    }
  });
});
