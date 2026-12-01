import { render } from '@testing-library/react';
import { page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { DashboardGrid } from './dashboard-grid';
import type { DashboardGridProps } from './dashboard-grid.types';
import { DashboardWidget } from './dashboard-widget';

const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/* The reproduction of the finding: `c` and `a` stored for a wide screen, `b` and `d` not. */
const LAYOUT = [
  { key: 'c', x: 0, y: 0, w: 6, h: 4 },
  { key: 'a', x: 8, y: 9, w: 4, h: 8 },
];

/**
 * Below the expanded class the grid flowed the widgets in the order of the
 * expanded layout, and a widget it did not name took whichever gap that
 * layout left. `narrowOrder="children"` flows them in the order the page wrote.
 */
describe('a dashboard grid drawn in the order of its children below the expanded class', () => {
  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it('flows the widgets in the order of the children', async () => {
    await open({ narrowOrder: 'children' });

    expect(articles()).toEqual(['a', 'b', 'c', 'd']);
  });

  it('keeps the order of the expanded layout by default', async () => {
    await open({});

    expect(articles()).not.toEqual(['a', 'b', 'c', 'd']);
  });

  it('offers Hide on the handle, and no move or size item', async () => {
    await open({ narrowOrder: 'children' });

    await userEvent.click(handle('a'));
    const items = await vi.waitFor(() => {
      const found = [...document.querySelectorAll('[role="menuitem"]')];
      expect(found.length).toBeGreaterThan(0);
      return found.map((item) => item.textContent);
    });

    expect(items).toEqual([expect.stringContaining('Hide')]);
    expect(document.querySelector('[data-part="resize-handle"]')).toBeNull();
  });

  it('hides a widget and leaves the expanded cells as stored', async () => {
    const onLayoutChange = vi.fn<NonNullable<DashboardGridProps['onLayoutChange']>>();
    await open({ narrowOrder: 'children', onLayoutChange });

    await userEvent.click(handle('a'));
    await userEvent.click(await vi.waitFor(() => menuItem('Hide')));

    const [next, request] = onLayoutChange.mock.calls[0]!;
    expect(request.change).toEqual({ kind: 'hide', key: 'a' });
    expect(next).toEqual([LAYOUT[0], { ...LAYOUT[1], hidden: true }]);
  });

  it('stands the widgets at their stored cells in the expanded class', async () => {
    await open({ narrowOrder: 'children', width: 1280 });

    expect(articles()).toEqual(['c', 'a', 'b', 'd']);
  });
});

async function open({
  narrowOrder,
  onLayoutChange,
  width = 390,
}: {
  narrowOrder?: DashboardGridProps['narrowOrder'];
  onLayoutChange?: DashboardGridProps['onLayoutChange'];
  width?: number;
}) {
  await page.viewport(width, 900);
  render(
    <DashboardGrid
      aria-label="Figures"
      defaultEditing
      defaultLayout={LAYOUT}
      {...(narrowOrder === undefined ? {} : { narrowOrder })}
      {...(onLayoutChange === undefined ? {} : { onLayoutChange })}
    >
      {['a', 'b', 'c', 'd'].map((key) => (
        <DashboardWidget defaultColumns={4} defaultRows={2} key={key} title={key} value={key} />
      ))}
    </DashboardGrid>,
  );
  for (let index = 0; index < 4; index += 1) await frame();
}

function articles() {
  return [...document.querySelectorAll('[data-part="widget"]')].map((widget) =>
    widget.querySelector('[data-part="title"]')?.textContent?.trim(),
  );
}

function handle(title: string) {
  return document.querySelector<HTMLElement>(`[aria-label="Rearrange ${title}"]`)!;
}

function menuItem(label: string) {
  const item = [...document.querySelectorAll<HTMLElement>('[role="menuitem"]')].find((each) =>
    each.textContent?.includes(label),
  );
  expect(item).toBeDefined();

  return item!;
}

/**
 * Before the grid measures its class — a server render, the first frame — the
 * stylesheet draws the narrow classes by its container query, while the
 * widgets stand in the layout's order. A grid in the order of its children
 * orders them so from that first frame.
 */
describe('a dashboard grid in the order of its children, before it measures its class', () => {
  afterEach(async () => {
    vi.unstubAllGlobals();
    await page.viewport(412, 915);
  });

  it('draws the widgets in the order of the children', async () => {
    /* No observer: the grid never measures, and stays on its container queries. */
    vi.stubGlobal('ResizeObserver', undefined);
    await open({ narrowOrder: 'children' });
    const tops = [...document.querySelectorAll<HTMLElement>('[data-part="widget"]')]
      .map((widget) => ({
        title: widget.querySelector('[data-part="title"]')?.textContent?.trim(),
        top: widget.getBoundingClientRect().top,
      }))
      .sort((a, b) => a.top - b.top)
      .map((widget) => widget.title);

    expect(document.querySelector('[data-ui="dashboard-grid"]')).not.toHaveAttribute(
      'data-size-class',
    );
    expect(tops).toEqual(['a', 'b', 'c', 'd']);
  });
});
