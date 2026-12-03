import { cleanup, fireEvent, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { MenuContent, MenuItem } from '../menu';
import { ContextMenu, ContextMenuTrigger } from './index';

afterEach(cleanup);

const frames = async (count: number) => {
  for (let index = 0; index < count; index += 1) {
    await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
  }
};

/**
 * The menu is anchored to the point pressed inside its target, as a dropdown
 * is anchored to its trigger. It was anchored to the point on the screen: a
 * scroll carried the target away and left the menu standing over whatever
 * scrolled under it.
 */
describe('a context menu while its target scrolls', () => {
  it('moves with the point it was opened at', async () => {
    const { baseElement } = render(
      <div data-testid="scroller" style={{ blockSize: 200, overflow: 'auto' }}>
        <div style={{ blockSize: 600, paddingBlockStart: 40 }}>
          <ContextMenu presentation="popover">
            <ContextMenuTrigger>
              <div style={{ blockSize: 60 }}>Q3 board deck.pdf</div>
            </ContextMenuTrigger>
            <MenuContent>
              <MenuItem>Open</MenuItem>
            </MenuContent>
          </ContextMenu>
        </div>
      </div>,
    );
    const target = baseElement.querySelector<HTMLElement>('[data-ui-context-menu]')!;
    const box = target.getBoundingClientRect();
    fireEvent.contextMenu(target, { clientX: box.left + 20, clientY: box.top + 20 });
    await expect
      .poll(() => baseElement.querySelector('[data-ui-menu][data-positioned]'))
      .not.toBeNull();
    await frames(3);
    const menu = baseElement.querySelector<HTMLElement>('[data-ui-menu]')!;
    const before = menu.getBoundingClientRect().top;

    baseElement.querySelector<HTMLElement>('[data-testid="scroller"]')!.scrollTop = 30;
    await frames(4);

    expect(menu.getBoundingClientRect().top - before).toBeCloseTo(-30, 0);
  });
});
