import { cleanup, render } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterEach, describe, expect, it } from 'vitest';

import { Cascader } from '../cascader';
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem } from '../combobox';
import { EntityPicker, localEntitySource } from '../entity-picker';
import { Listbox, ListboxLabel, ListboxOption } from '../listbox';
import { Menu, MenuContent, MenuItem, MenuTrigger } from '../menu';
import { Menubar } from '../menubar';
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectControl,
  MultiSelectItem,
} from '../multi-select';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../select';

const PEOPLE = [{ id: 'a', label: 'Daniel Okafor' }];

interface Place {
  readonly id: string;
  readonly name: string;
}

/**
 * An option the reader can take draws the hand, in every family that lists
 * options (SL11). `listbox` alone kept the arrow, beside a `select`, a
 * `combobox` and a `menu` that draw the hand on the same row.
 */
const CASES: readonly (readonly [string, string, ReactNode])[] = [
  [
    'listbox',
    '[data-part-option]',
    <Listbox aria-label="Docks" defaultValue="b">
      <ListboxOption value="a">
        <ListboxLabel>Dock 1</ListboxLabel>
      </ListboxOption>
      <ListboxOption value="b">
        <ListboxLabel>Dock 2</ListboxLabel>
      </ListboxOption>
    </Listbox>,
  ],
  [
    'select',
    '[data-part-item]',
    <Select defaultOpen>
      <SelectTrigger aria-label="Dock">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="a">Dock 1</SelectItem>
      </SelectContent>
    </Select>,
  ],
  [
    'multi-select',
    '[data-part-item]',
    <MultiSelect defaultOpen items={[{ label: 'Dock 1', value: 'a' }]}>
      <MultiSelectControl aria-label="Docks" />
      <MultiSelectContent>
        <MultiSelectItem value="a">Dock 1</MultiSelectItem>
      </MultiSelectContent>
    </MultiSelect>,
  ],
  [
    'combobox',
    '[data-part-item]',
    <Combobox defaultOpen>
      <ComboboxInput aria-label="Dock" />
      <ComboboxContent>
        <ComboboxItem value="a">Dock 1</ComboboxItem>
      </ComboboxContent>
    </Combobox>,
  ],
  [
    'cascader',
    '[data-part-node]',
    <Cascader
      aria-label="Dock"
      defaultOpen
      getKey={(place: Place) => place.id}
      getLabel={(place: Place) => place.name}
      nodes={[{ id: 'a', name: 'Dock 1' }]}
    />,
  ],
  [
    'entity-picker',
    '[role="option"]',
    <EntityPicker
      aria-label="Reviewer"
      defaultOpen
      entities={PEOPLE}
      source={localEntitySource(PEOPLE)}
    />,
  ],
  /* A menubar's trigger is pressed as a menu item is: it drew the arrow,
     beside items, tabs and navigation triggers that draw the hand. */
  [
    'menubar',
    '[data-ui-menubar] > [data-part-trigger]',
    <Menubar aria-label="Operations">
      <Menu value="orders">
        <MenuTrigger>Orders</MenuTrigger>
        <MenuContent>
          <MenuItem>New order</MenuItem>
        </MenuContent>
      </Menu>
    </Menubar>,
  ],
  [
    'menu',
    '[role="menuitem"]',
    <Menu defaultOpen>
      <MenuTrigger render={(props) => <button {...props}>Actions</button>} />
      <MenuContent>
        <MenuItem>Archive</MenuItem>
      </MenuContent>
    </Menu>,
  ],
];

afterEach(cleanup);

describe.each(CASES)('an option of a %s', (_, option, node) => {
  it('draws the hand, on itself and on its words', async () => {
    const { baseElement } = render(node);

    await expect.poll(() => baseElement.querySelector(option)).not.toBeNull();
    const element = baseElement.querySelector<HTMLElement>(option)!;
    const words = [...element.querySelectorAll<HTMLElement>('*')].filter((child) =>
      [...child.childNodes].some(
        (text) => text.nodeType === Node.TEXT_NODE && text.textContent?.trim(),
      ),
    );

    for (const target of [element, ...words]) {
      expect(getComputedStyle(target).cursor, target.outerHTML.slice(0, 80)).toBe('pointer');
    }
  });
});
