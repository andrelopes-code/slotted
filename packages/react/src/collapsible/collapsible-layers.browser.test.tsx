import { render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { page } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import { Accordion } from '../accordion';
import { Button } from '../button';
import {
  Drawer,
  DrawerBody,
  DrawerHeader,
  DrawerPanel,
  DrawerResizer,
  DrawerTitle,
} from '../drawer';
import { Toolbar } from '../toolbar';
import { Collapsible, CollapsibleHeader, CollapsiblePanel, CollapsibleTrigger } from './index';

/* The edges take no pointer, so a hit test reads paint order only once they take one; either pseudo-element. */
const HIT_EDGE = [
  "[data-ui-collapsible][data-variant='framed']::after",
  "[data-ui-accordion][data-variant='framed']::after",
  "[data-ui-toolbar][data-variant='outline']::after",
]
  .flatMap((after) => [after, after.replace('::after', '::before')])
  .map((selector) => `${selector} { pointer-events: auto !important; }`)
  .join('\n');

afterEach(async () => {
  document.querySelector('style[data-hit-edge]')?.remove();
  await page.viewport(412, 915);
});

const DISCLOSURE = (
  <Collapsible defaultOpen value="more" variant="framed">
    <CollapsibleHeader>
      <CollapsibleTrigger>More</CollapsibleTrigger>
    </CollapsibleHeader>
    <CollapsiblePanel>
      <div style={{ blockSize: 2000 }} />
    </CollapsiblePanel>
  </Collapsible>
);

const FRAMES: [string, ReactNode][] = [
  ['collapsible', DISCLOSURE],
  [
    'accordion',
    <Accordion defaultValue={['more']} key="accordion" variant="framed">
      {DISCLOSURE}
    </Accordion>,
  ],
  [
    'toolbar',
    <Toolbar aria-label="Tools" key="toolbar" variant="outline">
      <Button size="sm">More</Button>
    </Toolbar>,
  ],
];

/**
 * A family's layers stay under a sticky header of the container it scrolls
 * in. The frame's edge stood at `z-index: 1`, joined the stacking context
 * above the family, and was painted over a bottom sheet's header, which is at
 * 1 too and comes earlier in the tree.
 */
describe('a frame scrolled under a sticky header', () => {
  it.each(FRAMES)('keeps its edge under the header (%s)', async (family, frame) => {
    await page.viewport(393, 852);
    const style = document.head.appendChild(document.createElement('style'));
    style.setAttribute('data-hit-edge', '');
    style.textContent = HIT_EDGE;
    renderInSheet(
      <>
        {frame}
        <div style={{ blockSize: 2000 }} />
      </>,
    );
    const header = screen.getByText('Pick').closest<HTMLElement>('[data-part-header]')!;
    const root = document.querySelector<HTMLElement>(`[data-ui-${family}]`)!;
    await scrollUnder(root, header);

    /* A point on the frame's edge, where the frame and the header overlap. */
    const box = header.getBoundingClientRect();
    const frameBox = root.getBoundingClientRect();
    const top = Math.max(box.top, frameBox.top);
    const bottom = Math.min(box.bottom, frameBox.bottom);
    expect(bottom - top).toBeGreaterThan(8);
    const hit = document.elementFromPoint(frameBox.left + 0.5, (top + bottom) / 2);

    expect(header.contains(hit)).toBe(true);
  });

  /* The family makes no stacking context of its own, which would hold this under the page. */
  it('lets a fixed descendant stand over the page', () => {
    render(
      <>
        <div data-testid="bar" style={{ blockSize: 48, position: 'sticky', top: 0, zIndex: 3 }} />
        <Collapsible defaultOpen variant="framed">
          <CollapsibleHeader>
            <CollapsibleTrigger>More</CollapsibleTrigger>
          </CollapsibleHeader>
          <CollapsiblePanel>
            <div data-testid="full" style={{ inset: 0, position: 'fixed', zIndex: 5 }} />
          </CollapsiblePanel>
        </Collapsible>
      </>,
    );
    const bar = screen.getByTestId('bar').getBoundingClientRect();

    expect(document.elementFromPoint(bar.left + 10, bar.top + 10)).toBe(screen.getByTestId('full'));
  });
});

function renderInSheet(children: ReactNode) {
  render(
    <Drawer open side="bottom" size="content">
      <DrawerPanel>
        <DrawerResizer />
        <DrawerHeader>
          <DrawerTitle>Pick</DrawerTitle>
        </DrawerHeader>
        <DrawerBody>
          <div style={{ blockSize: 600 }} />
          {children}
        </DrawerBody>
      </DrawerPanel>
    </Drawer>,
  );
}

/** Scrolls the sheet until the frame's top is under the header, by half the frame up to 100 px. */
async function scrollUnder(frame: HTMLElement, header: HTMLElement) {
  const scroller = scrollerOf(header);
  const depth = Math.min(100, frame.getBoundingClientRect().height / 2);
  const offset = () =>
    frame.getBoundingClientRect().top - (header.getBoundingClientRect().bottom - depth);

  for (let attempt = 0; attempt < 5; attempt++) {
    scroller.scrollTop += offset();
    await nextFrame();
  }

  expect(Math.abs(offset())).toBeLessThanOrEqual(2);
}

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
