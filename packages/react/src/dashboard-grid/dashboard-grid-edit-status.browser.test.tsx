import { render } from '@testing-library/react';
import { cdp, page } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import { DashboardGrid } from './dashboard-grid';
import type { DashboardGridProps } from './dashboard-grid.types';
import { DashboardWidget } from './dashboard-widget';

const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/**
 * The edit status named drag, edges, Alt and Shift in every size class and
 * for every pointer, and moving and resizing for widgets that can do neither.
 * It says what the grid offers now.
 */
describe('the edit status of a dashboard grid', () => {
  afterEach(async () => {
    await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: true });
    await page.viewport(412, 915);
  });

  it('names the handle, and no keys or edges, under a finger on a phone', async () => {
    const status = await editStatus({ touch: true, width: 390 });

    expect(status).toContain('handle');
    expect(status).not.toMatch(/Alt|Shift|edges/);
  });

  it('names the drag, the edges and the keys under a mouse on a wide grid', async () => {
    const status = await editStatus({ touch: false, width: 1280 });

    expect(status).toMatch(/Drag a widget to move it/);
    expect(status).toMatch(/edges/);
    expect(status).toMatch(/Alt.*Shift/);
  });

  it('says nothing of moving or resizing when no widget can', async () => {
    const status = await editStatus({ fixed: true, touch: false, width: 1280 });

    expect(status).not.toMatch(/mov|resiz|drag|edges/i);
  });

  it('is the consumer’s sentence whole when one is written', async () => {
    const status = await editStatus({
      messages: { editStatus: 'Rearrange the figures.' },
      touch: true,
      width: 390,
    });

    expect(status).toBe('Rearrange the figures.');
  });
});

async function editStatus({
  fixed = false,
  messages,
  touch,
  width,
}: {
  fixed?: boolean;
  messages?: DashboardGridProps['messages'];
  touch: boolean;
  width: number;
}) {
  await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: touch });
  await page.viewport(width, 900);
  render(
    <DashboardGrid
      aria-label="Sales"
      defaultEditing
      defaultLayout={[
        { key: 'a', x: 0, y: 0, w: 4, h: 2 },
        { key: 'b', x: 4, y: 0, w: 4, h: 2 },
        { key: 'c', x: 8, y: 0, w: 4, h: 2 },
      ]}
      {...(messages === undefined ? {} : { messages })}
    >
      {['a', 'b', 'c'].map((key) => (
        <DashboardWidget
          key={key}
          {...(fixed ? { movable: false, resizable: false } : {})}
          title={key.toUpperCase()}
          value={key}
        />
      ))}
    </DashboardGrid>,
  );
  for (let index = 0; index < 3; index += 1) await frame();

  return document.querySelector('[data-part="edit-status"]')!.textContent;
}
