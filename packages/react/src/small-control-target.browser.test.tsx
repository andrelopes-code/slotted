import { render } from '@testing-library/react';
import { cdp, page } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { Button } from './button';
import { Chart } from './chart';
import { Segment, SegmentedControl } from './segmented-control';
import { StatCard, StatCardAction, StatCardFigure, StatCardLabel } from './stat-card';
import { installControlHeights } from './test/control-heights';
import { Toggle } from './toggle';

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
});
