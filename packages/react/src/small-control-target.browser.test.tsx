import { render } from '@testing-library/react';
import { cdp, page } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Button, IconButton } from './button';
import { ButtonGroup } from './button-group';
import { Chart } from './chart';
import { Segment, SegmentedControl } from './segmented-control';
import { StatCard, StatCardAction, StatCardFigure, StatCardLabel } from './stat-card';
import { installControlHeights } from './test/control-heights';
import { Toggle } from './toggle';
import { ToggleGroup, ToggleGroupItem } from './toggle-group';

/**
 * A small control is placed in tight slots: a stat card's action, a chart
 * card's header. On a coarse pointer it keeps its fine-pointer height, and an
 * invisible extension that takes no layout space carries its hit area to the
 * comfortable target.
 */
describe('a small control on a coarse pointer', () => {
  let removeHeights = () => {};

  beforeEach(async () => {
    removeHeights = installControlHeights();
    await page.viewport(393, 852);
  });

  afterEach(async () => {
    removeHeights();
    await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: true });
    await page.viewport(412, 915);
  });

  it('keeps its fine-pointer height', async () => {
    const heights: number[][] = [];

    for (const touch of [false, true]) {
      await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: touch });
      const { container, unmount } = render(
        <>
          <Button size="sm">Pending</Button>
          <SegmentedControl aria-label="Range" defaultValue="m" size="sm">
            <Segment value="m">Month</Segment>
            <Segment value="y">Year</Segment>
          </SegmentedControl>
        </>,
      );

      expect(matchMedia('(pointer: coarse)').matches).toBe(touch);
      heights.push(
        ['[data-ui="button"]', '[data-ui="segmented-control"]'].map(
          (selector) => container.querySelector(selector)!.getBoundingClientRect().height,
        ),
      );
      unmount();
    }

    expect(heights[1]).toEqual(heights[0]);
  });

  it('takes a press 6 px above and below its box', () => {
    const { container } = render(
      <div style={{ display: 'grid', gap: 40, justifyItems: 'start', padding: 40 }}>
        <Button size="sm">Pending</Button>
        <Toggle size="sm">Wrap</Toggle>
        <SegmentedControl aria-label="Range" defaultValue="m" size="sm">
          <Segment value="m">Month</Segment>
          <Segment value="y">Year</Segment>
        </SegmentedControl>
      </div>,
    );
    const targets = [
      ['[data-ui="button"]', '[data-ui="button"]'],
      ['[data-ui="toggle"]', '[data-ui="toggle"]'],
      ['[data-ui="segmented-control"]', '[data-part="control"]'],
    ] as const;

    for (const [box, target] of targets) {
      const rect = container.querySelector(box)!.getBoundingClientRect();
      const hit = container.querySelector(target)!;
      const x = rect.left + Math.min(rect.width / 4, 20);

      expect(document.elementFromPoint(x, rect.top - 6)).toBe(hit);
      expect(document.elementFromPoint(x, rect.bottom + 6)).toBe(hit);
    }
  });

  /*
   * The control after another paints over it, reach and all, so a reach that
   * lay over the control before took a press inside that control's own box.
   */
  it.each(['horizontal', 'vertical'] as const)(
    'never takes a press inside the box of the control before it (%s)',
    (orientation) => {
      const { container } = render(
        <div style={{ padding: 40 }}>
          <ButtonGroup aria-label="Edit" orientation={orientation}>
            <IconButton aria-label="Undo" size="sm">
              U
            </IconButton>
            <IconButton aria-label="Redo" size="sm">
              R
            </IconButton>
          </ButtonGroup>
          <ToggleGroup aria-label="Align" orientation={orientation} size="sm">
            <ToggleGroupItem value="start">S</ToggleGroupItem>
            <ToggleGroupItem value="end">E</ToggleGroupItem>
          </ToggleGroup>
        </div>,
      );
      const pairs = [
        container.querySelectorAll<HTMLElement>('[data-ui="button"]'),
        container.querySelectorAll<HTMLElement>('[data-ui="toggle-group"] [data-part="item"]'),
      ];

      for (const [first, second] of pairs.map((list) => [...list])) {
        const a = first!.getBoundingClientRect();
        const b = second!.getBoundingClientRect();
        const inA =
          orientation === 'horizontal'
            ? { x: a.right - 2, y: a.top + a.height / 2 }
            : { x: a.left + a.width / 2, y: a.bottom - 2 };
        const inB =
          orientation === 'horizontal'
            ? { x: b.left + 2, y: b.top + b.height / 2 }
            : { x: b.left + b.width / 2, y: b.top + 2 };

        expect(document.elementFromPoint(inA.x, inA.y)).toBe(first);
        expect(document.elementFromPoint(inB.x, inB.y)).toBe(second);
      }
    },
  );

  it('keeps a small toggle group at its fine-pointer height, its reach above and below', async () => {
    const heights: number[] = [];

    for (const touch of [false, true]) {
      await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: touch });
      const { container, unmount } = render(
        <div style={{ padding: 40 }}>
          <ToggleGroup aria-label="Align" size="sm">
            <ToggleGroupItem value="start">Start</ToggleGroupItem>
            <ToggleGroupItem value="end">End</ToggleGroupItem>
          </ToggleGroup>
        </div>,
      );
      const item = container.querySelector<HTMLElement>('[data-part="item"]')!;
      const box = item.getBoundingClientRect();
      heights.push(box.height);

      if (touch) {
        expect(document.elementFromPoint(box.left + 10, box.top - 6)).toBe(item);
        expect(document.elementFromPoint(box.left + 10, box.bottom + 6)).toBe(item);
      }
      unmount();
    }

    expect(heights[1]).toBe(heights[0]);
  });

  it('stays inside a stat card and a chart card', () => {
    const { container } = render(
      <>
        <StatCard>
          <StatCardLabel>Balance</StatCardLabel>
          <StatCardAction>
            <Button size="sm" tone="secondary" variant="ghost">
              Pending
            </Button>
          </StatCardAction>
          <StatCardFigure>1,200</StatCardFigure>
        </StatCard>

        <Chart
          actions={
            <SegmentedControl aria-label="Range" defaultValue="m" size="sm">
              <Segment value="m">Month</Segment>
              <Segment value="y">Year</Segment>
            </SegmentedControl>
          }
          data={[{ x: 'a', y: 1 }]}
          series={[{ field: 'y', kind: 'line' }]}
          size="sm"
          title="Balance"
          variant="card"
          x={{ field: 'x' }}
        />
      </>,
    );
    const pairs = [
      ['[data-ui="stat-card"]', '[data-ui="button"]'],
      ['[data-ui="chart"]', '[data-ui="segmented-control"]'],
    ] as const;

    for (const [card, control] of pairs) {
      const outer = container.querySelector(card)!.getBoundingClientRect();
      const inner = container.querySelector(`${card} ${control}`)!.getBoundingClientRect();

      expect(inner.top).toBeGreaterThanOrEqual(outer.top);
      expect(inner.bottom).toBeLessThanOrEqual(outer.bottom);
    }
  });

  it("lays a chart card's header out as on a fine pointer; its buttons take a press 6 px past their box", async () => {
    const layouts: ReturnType<typeof readChartHeader>[] = [];

    for (const touch of [false, true]) {
      await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: touch });
      const { container, unmount } = render(
        <Chart
          actions={
            <SegmentedControl aria-label="Range" defaultValue="90" size="sm">
              <Segment value="30">30 d</Segment>
              <Segment value="90">90 d</Segment>
              <Segment value="365">12 m</Segment>
            </SegmentedControl>
          }
          data={[{ x: 'a', y: 1 }]}
          series={[{ field: 'y', kind: 'line' }]}
          size="sm"
          title="Balance"
          variant="card"
          x={{ field: 'x' }}
        />,
      );

      expect(matchMedia('(pointer: coarse)').matches).toBe(touch);
      layouts.push(readChartHeader(container));
      unmount();
    }

    const [fine, coarse] = layouts;

    expect(coarse).toEqual(fine);
    expect(Math.abs(coarse!.centers.control - coarse!.centers.title)).toBeLessThanOrEqual(1);
    expect(Math.abs(coarse!.centers.trigger - coarse!.centers.title)).toBeLessThanOrEqual(1);
    for (const offset of [coarse!.control.top, coarse!.trigger.top]) {
      expect(offset).toBeGreaterThan(0);
    }

    for (const [touch, reach] of [
      [false, 0],
      [true, 6],
    ] as const) {
      await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: touch });
      const { container, unmount } = render(
        <Chart
          data={[{ x: 'a', y: 1 }]}
          series={[{ field: 'y', kind: 'line' }]}
          size="sm"
          title="Balance"
          variant="card"
          x={{ field: 'x' }}
        />,
      );
      const trigger = container.querySelector('[data-part="menu-trigger"]')!;
      const box = trigger.getBoundingClientRect();
      const x = box.left + box.width / 2;

      if (touch) {
        expect(document.elementFromPoint(x, box.top - reach)).toBe(trigger);
        expect(document.elementFromPoint(x, box.bottom + reach)).toBe(trigger);
      } else {
        expect(document.elementFromPoint(x, box.top - 2)).not.toBe(trigger);
      }

      unmount();
    }
  });
});

/** The header's controls, each box as offsets from the card's top and end edges. */
function readChartHeader(container: HTMLElement) {
  const card = container.querySelector('[data-ui="chart"]')!.getBoundingClientRect();
  const read = (selector: string) => {
    const box = container.querySelector(selector)!.getBoundingClientRect();

    return {
      height: box.height,
      right: card.right - box.right,
      top: box.top - card.top,
    };
  };
  const control = read('[data-part="actions"] [data-ui="segmented-control"]');
  const trigger = read('[data-part="menu-trigger"]');
  const title = read('[data-part="header"] [data-part="title"]');
  const middle = (box: typeof title) => box.top + box.height / 2;

  return {
    centers: { control: middle(control), title: middle(title), trigger: middle(trigger) },
    control,
    trigger,
  };
}
