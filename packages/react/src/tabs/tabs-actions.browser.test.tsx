import { render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { IconButton } from '../button';
import { Toolbar } from '../toolbar';
import { Tab, TabActions, TabList, TabPanel, Tabs } from './index';

import type { TabsProps } from './index';

const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/**
 * A small icon button is as tall as a small tab. Placed bare in the actions
 * slot and centred in a row the tab alone made, it filled the row and met the
 * edge the list stands on: with `track="none"` that edge is a card header's
 * own line. The slot keeps a step of air from both edges, the row grows to
 * hold it, and the tabs stretch with the row, so the marker still lands on the
 * edge. A Toolbar in the slot pads itself, so the slot adds nothing to it.
 */
describe('the actions beside a tab list', () => {
  afterEach(() => {
    document.body.replaceChildren();
  });

  it('keep the same air above and below a bare control as tall as the tabs', async () => {
    const bare = await geometry({ size: 'sm', track: 'none' });
    const { actions, button, list, marker } = await geometry(
      { size: 'sm', track: 'none' },
      { size: 'sm', toolbar: false },
    );

    expect(actions.inset).toBeGreaterThan(0);
    expect(button.top - list.top).toBeCloseTo(actions.inset, 1);
    expect(list.bottom - button.bottom).toBeCloseTo(actions.inset, 1);
    /* The marker still stands where it stood without the actions. */
    expect(list.bottom - marker.bottom).toBeCloseTo(bare.list.bottom - bare.marker.bottom, 1);
  });

  it('add nothing to a Toolbar, which keeps the air with its own padding', async () => {
    const { actions, button, list } = await geometry(
      { size: 'sm', track: 'none' },
      { size: 'sm', toolbar: true },
    );

    expect(actions.inset).toBe(0);
    expect(button.top - list.top).toBeGreaterThan(0);
    expect(button.top - list.top).toBeCloseTo(list.bottom - button.bottom, 1);
  });

  it('leave the row as tall as the tabs make it beside a shorter Toolbar', async () => {
    const bare = await geometry({ size: 'md' });
    const { list } = await geometry({ size: 'md' }, { size: 'sm', toolbar: true });

    expect(list.height).toBeCloseTo(bare.list.height, 1);
  });
});

interface Control {
  size: 'sm' | 'md';
  toolbar: boolean;
}

/**
 * One tab list, with one icon button in its actions slot when `control` is
 * given, inside a Toolbar or bare. The result holds the rectangles of the
 * list, the selected marker and the button, and the slot's block margin.
 */
async function geometry(props: Pick<TabsProps, 'size' | 'track'>, control?: Control) {
  const button = control && (
    <IconButton aria-label="Settings" size={control.size} variant="ghost">
      <svg viewBox="0 0 16 16" />
    </IconButton>
  );

  render(
    <Tabs defaultValue="a" {...props}>
      <TabList aria-label="Example">
        <Tab value="a">Preview</Tab>
        <Tab value="b">Code</Tab>
      </TabList>
      {control && !control.toolbar && <TabActions>{button}</TabActions>}
      {control?.toolbar && (
        <TabActions>
          <Toolbar aria-label="Example actions" size={control.size}>
            {button}
          </Toolbar>
        </TabActions>
      )}
      <TabPanel value="a">A</TabPanel>
      <TabPanel value="b">B</TabPanel>
    </Tabs>,
  );

  for (let index = 0; index < 3; index += 1) await frame();

  const root = document.body.lastElementChild!;
  const actions = root.querySelector('[data-part="actions"]');
  const result = {
    list: root.querySelector('[data-part="list"]')!.getBoundingClientRect(),
    marker: root.querySelector('[data-part="marker"]')!.getBoundingClientRect(),
    button: actions?.querySelector('button')?.getBoundingClientRect() ?? new DOMRect(),
    actions: { inset: actions ? parseFloat(getComputedStyle(actions).marginBlockStart) : 0 },
  };

  document.body.replaceChildren();

  return result;
}
