import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';

import { animationsEnd } from '../test/animations';
import { Menu, MenuContent, MenuItem, MenuTrigger } from './index';

/* The submenu's inset above its first item is taken off along the alignment. A fixed direction
   moved the submenu away from the item when it opened upward. */
describe('a submenu beside the item that opened it', () => {
  describe.each(['ltr', 'rtl'] as const)('in %s', (dir) => {
    it('has its first item level with the item when there is room below', async () => {
      const { first, item, layer } = await openSubmenu(dir, 40);

      expect(layer.dataset['align']).toBe('start');
      expect(Math.abs(first.top - item.top)).toBeLessThanOrEqual(0.5);
    });

    it('has its last item level with the item when it opens upward', async () => {
      const { item, last, layer } = await openSubmenu(dir, 420);

      expect(layer.dataset['align']).toBe('end');
      expect(Math.abs(last.bottom - item.bottom)).toBeLessThanOrEqual(0.5);
    });
  });
});

/** Opens a menu whose third item holds a submenu of eight items, its trigger `top` pixels down. */
async function openSubmenu(dir: 'ltr' | 'rtl', top: number) {
  await page.viewport(900, 620);
  render(
    <div dir={dir}>
      <div style={{ insetBlockStart: top, insetInlineStart: 40, position: 'absolute' }}>
        <Menu defaultOpen>
          <MenuTrigger>Actions</MenuTrigger>
          <MenuContent>
            <MenuItem>Edit</MenuItem>
            <MenuItem>Duplicate</MenuItem>
            <Menu defaultOpen>
              <MenuTrigger>Move to</MenuTrigger>
              <MenuContent>
                {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((folder) => (
                  <MenuItem key={folder}>Folder {folder}</MenuItem>
                ))}
              </MenuContent>
            </Menu>
          </MenuContent>
        </Menu>
      </div>
    </div>,
  );
  await expect.poll(() => document.querySelectorAll('[data-positioned]').length).toBe(2);
  const layer = [...document.querySelectorAll<HTMLElement>('[data-positioned]')].find((node) =>
    node.textContent.includes('Folder A'),
  )!;
  const items = [...layer.querySelectorAll('[role="menuitem"]')];
  const item = [...document.querySelectorAll('[role="menuitem"]')].find((node) =>
    node.textContent.includes('Move to'),
  )!;
  await settle();

  return {
    first: items[0]!.getBoundingClientRect(),
    item: item.getBoundingClientRect(),
    last: items.at(-1)!.getBoundingClientRect(),
    layer,
  };
}

/** The layers have arrived: every entrance has ended. */
async function settle() {
  for (let index = 0; index < 3; index += 1) {
    await new Promise((resolve) => requestAnimationFrame(resolve));
  }

  await animationsEnd();
}
