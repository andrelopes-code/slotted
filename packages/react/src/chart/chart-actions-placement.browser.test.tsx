import { cleanup, render } from '@testing-library/react';
import { page } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import { Segment, SegmentedControl } from '../segmented-control';
import { Chart } from './index';
import type { ChartProps } from './chart.types';

const data = [
  { label: 'Jan', balance: 120 },
  { label: 'Feb', balance: 132 },
];

/**
 * A narrow card had no width beside its title for a range control, and no way
 * to give the control a row of its own: `actions` shrink-wrapped it on the
 * title's line.
 */
describe('the actions of a card chart on a row of their own', () => {
  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it('span the header under the title, and leave the toolbar on the title’s line', async () => {
    const header = await open({ actionsPlacement: 'below' }, 390);
    const { control, title, trigger } = parts(header);

    expect(control.width).toBeCloseTo(header.getBoundingClientRect().width, 0);
    expect(control.top - title.bottom).toBeGreaterThanOrEqual(spaceFour(header) - 0.5);
    expect(Math.abs(middle(trigger) - middle(title))).toBeLessThanOrEqual(1);
  });

  it('stay on the title’s line by default', async () => {
    const header = await open({}, 390);
    const { control, title } = parts(header);

    expect(Math.abs(middle(control) - middle(title))).toBeLessThanOrEqual(1);
  });

  it('take their own row under auto only where the card is narrow', async () => {
    const narrow = parts(await open({ actionsPlacement: 'auto' }, 390));
    expect(narrow.control.top).toBeGreaterThan(narrow.title.bottom);

    const wide = parts(await open({ actionsPlacement: 'auto' }, 1024));
    expect(Math.abs(middle(wide.control) - middle(wide.title))).toBeLessThanOrEqual(1);
  });
});

async function open(props: Partial<ChartProps>, width: number) {
  cleanup();
  await page.viewport(width, 844);
  const { container } = render(
    <Chart
      actions={
        <SegmentedControl aria-label="Range" defaultValue="90" fullWidth size="sm">
          <Segment value="30">30 d</Segment>
          <Segment value="90">90 d</Segment>
          <Segment value="365">12 m</Segment>
        </SegmentedControl>
      }
      data={data}
      series={[{ field: 'balance', kind: 'line' }]}
      size="sm"
      title="Balance"
      variant="card"
      x={{ field: 'label' }}
      {...props}
    />,
  );

  return container.querySelector<HTMLElement>('[data-part="header"]')!;
}

function parts(header: HTMLElement) {
  const box = (selector: string) => header.querySelector(selector)!.getBoundingClientRect();

  return {
    control: box('[data-part="actions"] [data-ui="segmented-control"]'),
    title: box('[data-part="title"]'),
    trigger: box('[data-part="menu-trigger"]'),
  };
}

function middle(box: DOMRect) {
  return box.top + box.height / 2;
}

/** `--slotted-space-4` as the header resolves it, in pixels. */
function spaceFour(header: HTMLElement) {
  const probe = document.createElement('div');
  probe.style.blockSize = 'var(--slotted-space-4, 0.5rem)';
  header.append(probe);
  const height = probe.getBoundingClientRect().height;
  probe.remove();

  return height;
}
