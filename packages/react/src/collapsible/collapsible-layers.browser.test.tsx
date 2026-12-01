import { render, screen } from '@testing-library/react';
import { page } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import {
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerPanel,
  DrawerResizer,
  DrawerTitle,
} from '../drawer';
import { Collapsible, CollapsibleHeader, CollapsiblePanel, CollapsibleTrigger } from './index';

/* The edge takes no pointer, so a hit test reads paint order only once it takes one. */
const HIT_EDGE =
  "[data-ui-collapsible][data-variant='framed']::before { pointer-events: auto !important; }";

afterEach(async () => {
  document.querySelector('style[data-hit-edge]')?.remove();
  await page.viewport(412, 915);
});

describe('the framed edge', () => {
  it('stays under the sticky header of a bottom sheet', async () => {
    await page.viewport(393, 852);
    const style = document.head.appendChild(document.createElement('style'));
    style.setAttribute('data-hit-edge', '');
    style.textContent = HIT_EDGE;
    render(
      <Drawer open side="bottom" size="content">
        <DrawerPanel>
          <DrawerResizer />
          <DrawerHeader>
            <DrawerTitle>Pick</DrawerTitle>
          </DrawerHeader>
          <DrawerBody>
            <div style={{ blockSize: 600 }} />
            <Collapsible variant="framed" defaultOpen>
              <CollapsibleHeader>
                <CollapsibleTrigger>More</CollapsibleTrigger>
              </CollapsibleHeader>
              <CollapsiblePanel>
                <div style={{ blockSize: 2000 }} />
              </CollapsiblePanel>
            </Collapsible>
          </DrawerBody>
        </DrawerPanel>
      </Drawer>,
    );
    const header = screen.getByText('Pick').closest<HTMLElement>('[data-part-header]')!;
    const frame = screen.getByText('More').closest<HTMLElement>('[data-ui-collapsible]')!;
    const scroller = scrollerOf(header);

    for (let attempt = 0; attempt < 5; attempt++) {
      const offset =
        frame.getBoundingClientRect().top - (header.getBoundingClientRect().bottom - 100);
      scroller.scrollTop += offset;
      await nextFrame();
    }

    const headerBox = header.getBoundingClientRect();
    const frameBox = frame.getBoundingClientRect();
    expect(Math.abs(frameBox.top - (headerBox.bottom - 100))).toBeLessThanOrEqual(2);

    const hit = document.elementFromPoint(frameBox.left + 0.5, headerBox.top + 10);
    expect(header.contains(hit)).toBe(true);
  });
});

function scrollerOf(element: HTMLElement): HTMLElement {
  let node = element.parentElement;

  while (node) {
    const { overflowY } = getComputedStyle(node);
    if (/(auto|scroll)/.test(overflowY) && node.scrollHeight > node.clientHeight) return node;
    node = node.parentElement;
  }

  throw new Error('no scroller');
}

function nextFrame() {
  return new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));
}
