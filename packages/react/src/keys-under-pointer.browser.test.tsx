import { render } from '@testing-library/react';
import type { ReactNode } from 'react';
import { page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  ActionSheet,
  ActionSheetContent,
  ActionSheetItem,
  ActionSheetList,
  ActionSheetTitle,
} from './action-sheet';
import { Cascader } from './cascader';
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem } from './combobox';
import { CommandPalette } from './command-palette';
import { EntityPicker } from './entity-picker';
import { Menu, MenuContent, MenuItem, MenuTrigger } from './menu';
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectControl,
  MultiSelectItem,
} from './multi-select';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './select';

const ROWS = Array.from({ length: 14 }, (_, index) => `Row ${String(index + 1)}`);

const menu = (presentation: 'auto' | 'popover') => (
  <Menu defaultOpen key={presentation} presentation={presentation}>
    <MenuTrigger>Open</MenuTrigger>
    <MenuContent>
      {ROWS.map((row) => (
        <MenuItem key={row}>{row}</MenuItem>
      ))}
    </MenuContent>
  </Menu>
);

/** The lists whose rows take the focus themselves. */
const FOCUSED: readonly [name: string, list: ReactNode][] = [
  ['Menu', menu('popover')],
  ['Menu in a sheet', menu('auto')],
  [
    'ActionSheet',
    <ActionSheet defaultOpen key="action-sheet">
      <ActionSheetContent>
        <ActionSheetTitle>Rows</ActionSheetTitle>
        <ActionSheetList>
          {ROWS.map((row) => (
            <ActionSheetItem key={row}>{row}</ActionSheetItem>
          ))}
        </ActionSheetList>
      </ActionSheetContent>
    </ActionSheet>,
  ],
];

/** The lists whose field or trigger points at the row. */
const POINTED: readonly [name: string, list: ReactNode][] = [
  [
    'Select',
    <Select aria-label="Row" key="select" presentation="popover">
      <SelectTrigger>
        <SelectValue placeholder="Row" />
      </SelectTrigger>
      <SelectContent>
        {ROWS.map((row) => (
          <SelectItem key={row} value={row}>
            {row}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>,
  ],
  [
    'Combobox',
    <Combobox aria-label="Row" key="combobox">
      <ComboboxInput />
      <ComboboxContent>
        {ROWS.map((row) => (
          <ComboboxItem key={row} value={row}>
            {row}
          </ComboboxItem>
        ))}
      </ComboboxContent>
    </Combobox>,
  ],
  [
    'MultiSelect',
    <MultiSelect aria-label="Row" key="multi-select" presentation="popover">
      <MultiSelectControl />
      <MultiSelectContent>
        {ROWS.map((row) => (
          <MultiSelectItem key={row} value={row}>
            {row}
          </MultiSelectItem>
        ))}
      </MultiSelectContent>
    </MultiSelect>,
  ],
  [
    'EntityPicker',
    <EntityPicker
      aria-label="Row"
      items={ROWS.map((row) => ({ avatar: null, id: row, label: row }))}
      key="entity-picker"
      media="none"
      presentation="popover"
    />,
  ],
  [
    'CommandPalette',
    <CommandPalette
      defaultOpen
      items={ROWS.map((row) => ({ id: row, label: row }))}
      key="command-palette"
    />,
  ],
];

beforeEach(async () => {
  await page.viewport(375, 360);
});

afterEach(async () => {
  await mouse(1, 1);
  await page.viewport(412, 915);
});

/**
 * The arrows scroll a long list under a mouse that rests on it, and the browser
 * then says which row is under the mouse. That row took the highlight from the
 * keys, or the row that held the focus gave it to the whole list, and the next
 * arrow went on from there.
 */
describe.each([...FOCUSED, ...POINTED])('the arrows in a %s', (_, list) => {
  it.each([
    ['at the top of it', 0.02],
    ['at the foot of it', 0.98],
  ])('go through every row with the mouse resting %s', async (__, share) => {
    render(list);
    await opened();
    const box = visible();
    await mouse(box.left + box.width / 2 - 3, box.top + box.height * share);
    await mouse(box.left + box.width / 2, box.top + box.height * share);
    await still();

    const start = ROWS.indexOf(lit()!);
    const passed: unknown[] = [];
    for (let step = start + 1; step < ROWS.length; step += 1) {
      await userEvent.keyboard('{ArrowDown}');
      await still();
      passed.push(lit());
    }

    expect(passed).toEqual(ROWS.slice(start + 1));
  });
});

describe.each([...FOCUSED, ...POINTED])('the mouse moving over a %s', (_, list) => {
  it('lights the row it reaches', async () => {
    render(list);
    await opened();

    for (const index of [2, 4]) {
      const { height, left, top, width } = rows()[index]!.getBoundingClientRect();
      await mouse(left + width / 2, top + height / 2);
      await vi.waitFor(() => expect(lit()).toBe(ROWS[index]));
    }
  });
});

describe.each([...FOCUSED, ...POINTED])(
  'the row the arrows of a %s brought under the mouse',
  (_, list) => {
    it('lights as the mouse moves inside it', async () => {
      render(list);
      await opened();
      const box = visible();
      const x = box.left + box.width / 2;
      const y = box.top + box.height / 2;
      await mouse(x, y);
      while (lit() !== ROWS.at(-1)) {
        await userEvent.keyboard('{ArrowDown}');
        await still();
      }
      const under = rows().find((row) => row.contains(document.elementFromPoint(x, y)))!;

      await mouse(x + 2, y);

      await vi.waitFor(() => expect(lit()).toBe(under.textContent));
    });
  },
);

describe.each(FOCUSED)('a row of a %s the mouse lit', (_, list) => {
  it('gives the focus to the list as the mouse leaves it', async () => {
    render(list);
    await opened();
    const row = rows()[2]!;
    const { height, left, top, width } = row.getBoundingClientRect();

    await mouse(left + width / 2 - 3, top + height / 2);
    await mouse(left + width / 2, top + height / 2);
    await vi.waitFor(() => expect(document.activeElement).toBe(row));
    await mouse(2, 2);

    await vi.waitFor(() => expect(rows()).not.toContain(document.activeElement));
    expect(document.activeElement!.contains(row)).toBe(true);
  });
});

describe('a submenu the arrows brought under the mouse', () => {
  it('opens as the mouse moves inside its item, and not before', async () => {
    const [x, y] = [80, 200];
    await mouse(x, y);
    render(
      <Menu defaultOpen presentation="popover" submenuOpenDelay={50}>
        <MenuTrigger>Open</MenuTrigger>
        <MenuContent>
          {ROWS.map((row) => (
            <Menu key={row} presentation="popover" submenuOpenDelay={50}>
              <MenuTrigger>{row}</MenuTrigger>
              <MenuContent>
                <MenuItem>Folder</MenuItem>
              </MenuContent>
            </Menu>
          ))}
        </MenuContent>
      </Menu>,
    );
    await opened();
    await userEvent.keyboard('{End}');
    await new Promise((resolve) => setTimeout(resolve, 200));
    const under = rows().find((row) => row.contains(document.elementFromPoint(x, y)))!;
    const open = () => rows().filter((row) => row.getAttribute('aria-expanded') === 'true');
    expect(open()).toEqual([]);

    await mouse(x + 2, y);

    await vi.waitFor(() => expect(open()).toEqual([under]));
  });
});

describe('a branch of a Cascader the arrows brought under the mouse', () => {
  it('shows its level as the mouse moves inside it, and not before', async () => {
    await page.viewport(900, 360);
    render(
      <Cascader
        aria-label="Row"
        expandOn="hover"
        getChildren={(row: Row) => row.children}
        getKey={(row: Row) => row.name}
        getLabel={(row: Row) => row.name}
        hoverDelay={50}
        nodes={ROWS.map((name) => ({ children: [{ name: `${name} dock` }], name }))}
        presentation="popover"
      />,
    );
    await opened();
    const { height, left, top } = rows()[2]!.getBoundingClientRect();
    const x = left + 40;
    const y = top + height / 2;
    await mouse(x, y);
    await vi.waitFor(() => expect(expanded()).toEqual([ROWS[2]]));

    while (lit() !== ROWS.at(-1)) {
      await userEvent.keyboard('{ArrowDown}');
      await still();
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
    const under = rows().find((row) => row.contains(document.elementFromPoint(x, y)))!;
    expect(expanded()).not.toContain(name(under));

    await mouse(x + 2, y);

    await vi.waitFor(() => expect(expanded()).toEqual([name(under)]));
  });
});

interface Row {
  readonly name: string;
  readonly children?: readonly Row[];
}

/** The label of a row: a branch draws the count of its children too. */
const name = (row: Element | undefined) =>
  (row?.querySelector('[data-part="label"]') ?? row)?.textContent;
const expanded = () =>
  [...document.querySelectorAll('[role="treeitem"][aria-expanded="true"]')].map(name);
const rows = () => [
  ...document.querySelectorAll<HTMLElement>(
    '[role="menuitem"], [role="option"], [role="treeitem"]',
  ),
];

/** The text of the row the keys stand on. */
function lit() {
  const focused = document.activeElement!;
  const id = focused.getAttribute('aria-activedescendant');
  const row = id === null ? focused : document.getElementById(id);

  return name(rows().find((candidate) => candidate === row));
}

async function opened() {
  if (rows().length === 0) {
    document.querySelector<HTMLElement>('[role="combobox"], [data-part="trigger"]')!.focus();
    await userEvent.keyboard('{ArrowDown}');
  }
  await vi.waitFor(() => expect(rows()).toHaveLength(ROWS.length));
  await new Promise((resolve) => setTimeout(resolve, 400));
}

/** What of the list is on the screen. */
function visible() {
  const list = document.querySelector('[role="menu"], [role="listbox"]')!.getBoundingClientRect();
  const top = Math.max(list.top, 0);

  return {
    height: Math.min(list.bottom, window.innerHeight) - top,
    left: list.left,
    top,
    width: list.width,
  };
}

/** Moves the mouse, which stays there. */
async function mouse(x: number, y: number) {
  await userEvent.hover(document.documentElement, { force: true, position: { x, y } });
}

/** Time for the browser to say what is under the mouse after a scroll. */
async function still() {
  for (let frame = 0; frame < 2; frame += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }
}
