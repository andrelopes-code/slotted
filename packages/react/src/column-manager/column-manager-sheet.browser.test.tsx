import type { GridColumn } from '@slotted/core/grid';
import { render } from '@testing-library/react';
import { useRef } from 'react';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { ColumnManager, ColumnManagerTrigger } from './column-manager';
import type { ColumnManagerHandle, ColumnManagerPresentation } from './column-manager.types';

/**
 * On a phone the panel was a popover under the trigger, its footer below the
 * fold of a long list. It is the bottom sheet every popover rises in, its
 * rows one scroll with the sheet and its footer at the foot of the screen.
 */
describe('the column manager on a phone', () => {
  beforeEach(async () => {
    await page.viewport(393, 852);
  });

  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it('is a bottom sheet with its footer at the foot of the screen, the keyboard down', async () => {
    render(<Wired />);

    await open();
    const root = document.querySelector<HTMLElement>('[data-ui="column-manager"]')!;
    const footer = root.querySelector<HTMLElement>('[data-part="footer"]')!;
    const list = root.querySelector<HTMLElement>('[data-part="list"]')!;

    expect(layer()!.dataset['presentation']).toBe('sheet');
    expect(Math.round(root.getBoundingClientRect().width)).toBe(393);
    expect(Math.round(footer.getBoundingClientRect().bottom)).toBe(852);
    expect(footer.querySelector('button')!.getBoundingClientRect().height).toBeGreaterThanOrEqual(
      44,
    );
    expect(list.scrollHeight).toBe(list.clientHeight);
    expect(document.activeElement?.tagName).not.toBe('INPUT');
  });

  it('keeps the footer at the foot of the screen as the rows scroll under it', async () => {
    render(<Wired />);
    await open();
    const footer = document.querySelector<HTMLElement>(
      '[data-ui="column-manager"] > [data-part="footer"]',
    )!;

    const first = document.querySelector<HTMLElement>(
      '[data-ui="column-manager"] [data-part="item"]',
    )!;
    const top = first.getBoundingClientRect().top;

    layer()!.scrollBy({ top: 400 });
    await vi.waitFor(() => expect(first.getBoundingClientRect().top).toBeLessThan(top - 100));

    expect(Math.round(footer.getBoundingClientRect().bottom)).toBe(852);
  });

  it.each([
    ['presentation="popover" on a phone', 'popover', 393],
    ['no presentation on a wide screen', undefined, 1024],
  ] as const)('opens anchored onto its search field with %s', async (_, presentation, width) => {
    await page.viewport(width, 852);
    render(<Wired presentation={presentation} />);

    await userEvent.click(trigger());
    await vi.waitFor(() => expect(layer()?.hasAttribute('data-open')).toBe(true));

    expect(layer()!.dataset['presentation']).toBe('popover');
    await vi.waitFor(() =>
      expect(document.activeElement).toBe(
        document.querySelector('[data-ui="column-manager"] [data-part="search"] input'),
      ),
    );
  });
});

const COLUMNS: GridColumn[] = Array.from({ length: 40 }, (_, index) => ({
  id: `c${String(index + 1)}`,
  label: `Column ${String(index + 1)}`,
}));

interface WiredProps {
  presentation?: ColumnManagerPresentation | undefined;
}

function Wired({ presentation }: WiredProps) {
  const ref = useRef<ColumnManagerHandle>(null);

  return (
    <>
      <ColumnManagerTrigger manager={ref}>Columns</ColumnManagerTrigger>
      <ColumnManager
        apply="confirm"
        columns={COLUMNS}
        ref={ref}
        {...(presentation === undefined ? {} : { presentation })}
      />
    </>
  );
}

const trigger = () => document.querySelector<HTMLElement>('[data-column-manager-trigger]')!;
const layer = () => document.querySelector<HTMLElement>('[data-ui="popover"][data-part="root"]');

/** A finger on the trigger, as a phone opens it. */
async function open() {
  const box = trigger().getBoundingClientRect();
  const frame = window.frameElement?.getBoundingClientRect();
  const point = {
    x: (frame?.left ?? 0) + box.left + Math.min(20, box.width / 2),
    y: (frame?.top ?? 0) + box.top + box.height / 2,
  };
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [point] });
  await cdp().send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await vi.waitFor(() => expect(layer()?.hasAttribute('data-open')).toBe(true));
  for (let index = 0; index < 5; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
  await Promise.allSettled(document.getAnimations().map((animation) => animation.finished));
}
