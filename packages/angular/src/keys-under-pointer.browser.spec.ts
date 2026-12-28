import { Component } from '@angular/core';
import type { Type } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import {
  SlActionSheet,
  SlActionSheetHeader,
  SlActionSheetItem,
  SlActionSheetList,
  SlActionSheetTitle,
  SlActionSheetTrigger,
} from '@slotted/angular/action-sheet';
import { SlCascader } from '@slotted/angular/cascader';
import { SlCombobox, SlComboboxItem } from '@slotted/angular/combobox';
import { SlEntityPicker } from '@slotted/angular/entity-picker';
import { SlMenu, SlMenuItem, SlMenuTrigger } from '@slotted/angular/menu';
import { SlMultiSelect, SlMultiSelectItem } from '@slotted/angular/multi-select';
import { SlSelect, SlSelectItem } from '@slotted/angular/select';
import { page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

const ROWS = Array.from({ length: 14 }, (_, index) => `Row ${String(index + 1)}`);

@Component({
  imports: [SlMenu, SlMenuItem, SlMenuTrigger],
  template: `
    <button data-opener [slMenuTriggerFor]="menu">Open</button>
    <sl-menu #menu>
      @for (row of rows; track row) {
        <button slMenuItem>{{ row }}</button>
      }
    </sl-menu>
  `,
})
class MenuRows {
  readonly rows = ROWS;
}

@Component({
  imports: [
    SlActionSheet,
    SlActionSheetHeader,
    SlActionSheetItem,
    SlActionSheetList,
    SlActionSheetTitle,
    SlActionSheetTrigger,
  ],
  template: `
    <button data-opener [slActionSheetTrigger]="sheet">Open</button>
    <sl-action-sheet #sheet="slActionSheet">
      <header slActionSheetHeader><h2 slActionSheetTitle>Rows</h2></header>
      <div slActionSheetList>
        @for (row of rows; track row) {
          <button slActionSheetItem>{{ row }}</button>
        }
      </div>
    </sl-action-sheet>
  `,
})
class ActionSheetRows {
  readonly rows = ROWS;
}

@Component({
  imports: [SlSelect, SlSelectItem],
  template: `
    <sl-select aria-label="Row" presentation="popover">
      @for (row of rows; track row) {
        <sl-select-item [value]="row">{{ row }}</sl-select-item>
      }
    </sl-select>
  `,
})
class SelectRows {
  readonly rows = ROWS;
}

@Component({
  imports: [SlCombobox, SlComboboxItem],
  template: `
    <sl-combobox aria-label="Row">
      @for (row of rows; track row) {
        <sl-combobox-item [label]="row" [value]="row" />
      }
    </sl-combobox>
  `,
})
class ComboboxRows {
  readonly rows = ROWS;
}

@Component({
  imports: [SlMultiSelect, SlMultiSelectItem],
  template: `
    <sl-multi-select aria-label="Row" presentation="popover">
      @for (row of rows; track row) {
        <sl-multi-select-item [label]="row" [value]="row" />
      }
    </sl-multi-select>
  `,
})
class MultiSelectRows {
  readonly rows = ROWS;
}

@Component({
  imports: [SlEntityPicker],
  template: `
    <sl-entity-picker aria-label="Row" media="none" presentation="popover" [items]="rows" />
  `,
})
class EntityPickerRows {
  readonly rows = ROWS.map((row) => ({ avatar: null, id: row, label: row }));
}

@Component({
  imports: [SlMenu, SlMenuItem, SlMenuTrigger],
  template: `
    <button data-opener [slMenuTriggerFor]="menu">Open</button>
    <sl-menu #menu>
      @for (row of rows; track row) {
        <button slMenuItem [slMenuTriggerFor]="folder">{{ row }}</button>
        <sl-menu #folder [submenuOpenDelay]="50"><button slMenuItem>Folder</button></sl-menu>
      }
    </sl-menu>
  `,
})
class Submenus {
  readonly rows = ROWS;
}

interface Row {
  readonly name: string;
  readonly children?: readonly Row[];
}

@Component({
  imports: [SlCascader],
  template: `
    <sl-cascader
      aria-label="Row"
      expandOn="hover"
      presentation="popover"
      [getChildren]="children"
      [getKey]="key"
      [getLabel]="key"
      [hoverDelay]="50"
      [nodes]="nodes"
    />
  `,
})
class CascaderRows {
  readonly nodes: readonly Row[] = ROWS.map((name) => ({
    children: [{ name: `${name} dock` }],
    name,
  }));
  readonly children = (row: Row) => row.children;
  readonly key = (row: Row) => row.name;
}

const LISTS: readonly [name: string, host: Type<unknown>][] = [
  ['Menu', MenuRows],
  ['ActionSheet', ActionSheetRows],
  ['Select', SelectRows],
  ['Combobox', ComboboxRows],
  ['MultiSelect', MultiSelectRows],
  ['EntityPicker', EntityPickerRows],
];

beforeEach(async () => {
  await page.viewport(375, 360);
});

afterEach(async () => {
  await mouse(1, 1);
  TestBed.resetTestingModule();
  await page.viewport(412, 915);
});

/** The twin of `keys-under-pointer.browser.test.tsx` in `@slotted/react`. */
describe.each(LISTS)('a %s under a mouse', (_, host) => {
  it.each([0.02, 0.98])(
    'lets the arrows go through every row while the mouse rests, at %s',
    async (share) => {
      await open(host);
      const { height, left, top, width } = visible();
      await mouse(left + width / 2 - 3, top + height * share);
      await mouse(left + width / 2, top + height * share);
      await still();

      const start = ROWS.indexOf(lit()!);
      const passed: (string | undefined)[] = [];
      for (let step = start + 1; step < ROWS.length; step += 1) {
        await userEvent.keyboard('{ArrowDown}');
        await still();
        passed.push(lit());
      }

      expect(passed).toEqual(ROWS.slice(start + 1));
    },
  );

  it('lights the row the mouse moves in, brought there by a scroll or not', async () => {
    await open(host);
    const { height, left, top, width } = visible();
    const x = left + width / 2;
    const y = top + height / 2;
    await mouse(x, y);
    await expect.poll(lit).toBe(rowAt(x, y));

    while (lit() !== ROWS.at(-1)) {
      await userEvent.keyboard('{ArrowDown}');
      await still();
    }
    await mouse(x + 2, y);

    await expect.poll(lit).toBe(rowAt(x, y));
  });
});

describe('a submenu the arrows brought under the mouse', () => {
  it('opens as the mouse moves inside its item, and not before', async () => {
    const [x, y] = [80, 200];
    await mouse(x, y);
    await open(Submenus);
    await userEvent.keyboard('{End}');
    await new Promise((resolve) => setTimeout(resolve, 200));
    const opened = () =>
      rows()
        .filter((row) => row.getAttribute('aria-expanded') === 'true')
        .map(text);
    expect(opened()).toEqual([]);
    const under = rowAt(x, y);

    await mouse(x + 2, y);

    await expect.poll(opened).toEqual([under]);
  });
});

describe('a branch of a Cascader the arrows brought under the mouse', () => {
  it('shows its level as the mouse moves inside it, and not before', async () => {
    await page.viewport(900, 360);
    await open(CascaderRows);
    const { height, left, top } = rows()[2]!.getBoundingClientRect();
    const x = left + 40;
    const y = top + height / 2;
    const expanded = () =>
      [...document.querySelectorAll('[role="treeitem"][aria-expanded="true"]')].map(text);
    await mouse(x, y);
    await expect.poll(expanded).toEqual([ROWS[2]]);

    while (lit() !== ROWS.at(-1)) {
      await userEvent.keyboard('{ArrowDown}');
      await still();
    }
    await new Promise((resolve) => setTimeout(resolve, 200));
    const under = rowAt(x, y);
    expect(expanded()).not.toContain(under);

    await mouse(x + 2, y);

    await expect.poll(expanded).toEqual([under]);
  });
});

/** The label of a row: a branch draws the count of its children too. */
const text = (row: Element | undefined) =>
  (row?.querySelector('[data-part="label"]') ?? row)?.textContent?.trim();
const rows = () =>
  [
    ...document.querySelectorAll<HTMLElement>(
      '[role="menuitem"], [role="option"], [role="treeitem"]',
    ),
  ].filter((row) => ROWS.includes(text(row)!));
const rowAt = (x: number, y: number) =>
  text(rows().find((row) => row.contains(document.elementFromPoint(x, y))));

/** The text of the row the keys stand on. */
function lit(): string | undefined {
  const focused = document.activeElement!;
  const id = focused.getAttribute('aria-activedescendant');
  const row = id === null ? focused : document.getElementById(id);

  return text(rows().find((candidate) => candidate === row));
}

async function open(host: Type<unknown>) {
  const fixture = TestBed.createComponent(host);
  fixture.detectChanges();
  await fixture.whenStable();
  document.querySelector<HTMLElement>('[data-opener], [role="combobox"]')!.focus();
  await userEvent.keyboard(document.querySelector('[data-opener]') ? '{Enter}' : '{ArrowDown}');
  await expect.poll(() => rows().length).toBe(ROWS.length);
  await new Promise((resolve) => setTimeout(resolve, 400));
}

/** What of the list is on the screen. */
function visible() {
  const list = rows()[0]!
    .closest('[role="menu"], [role="listbox"], [role="tree"]')!
    .getBoundingClientRect();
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
