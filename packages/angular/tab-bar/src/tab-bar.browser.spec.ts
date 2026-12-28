import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { page } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import {
  SlTabBar,
  SlTabBarItem,
  SlTabBarLabel,
  SlTabBarLink,
  SlTabBarList,
  SlTabBarMore,
  SlTabBarMoreList,
} from './public-api';
import type { TabBarPosition } from './public-api';

const SIZE = '--slotted-tab-bar-block-size';

@Component({
  imports: [
    SlTabBar,
    SlTabBarItem,
    SlTabBarLabel,
    SlTabBarLink,
    SlTabBarList,
    SlTabBarMore,
    SlTabBarMoreList,
  ],
  template: `
    <div style="block-size: 2000px"></div>
    <nav slTabBar hideOnScroll [position]="position()" [(value)]="value">
      <ul slTabBarList>
        <li slTabBarItem value="orders">
          <a slTabBarLink href="#orders"><span slTabBarLabel>Orders</span></a>
        </li>
        <li slTabBarMore>
          <ul slTabBarMoreList>
            <li slTabBarItem value="reports">
              <a slTabBarLink href="#reports"><span slTabBarLabel>Reports</span></a>
            </li>
          </ul>
        </li>
      </ul>
    </nav>
  `,
})
class Host {
  readonly position = signal<TabBarPosition>('sticky');
  readonly value = signal<string | null>('orders');
}

/** The twin of `tab-bar.browser.test.tsx` of `@slotted/react`: what the binding itself wires. */
describe('a bar at the end of a long page', () => {
  afterEach(() => {
    TestBed.resetTestingModule();
    scrollTo(0, 0);
  });

  it('leaves on the way down, and comes back up and on a new section', async () => {
    const fixture = await mount();

    await scrollIn(600);
    expect(bar().getBoundingClientRect().top).toBeGreaterThanOrEqual(innerHeight - 0.5);

    await scrollIn(-200);
    expect(bar().getBoundingClientRect().bottom).toBeCloseTo(innerHeight, 0);

    await scrollIn(400);
    expect(bar().hasAttribute('data-concealed')).toBe(true);

    fixture.componentInstance.value.set('reports');
    await settled();
    expect(bar().getBoundingClientRect().bottom).toBeCloseTo(innerHeight, 0);
  });

  it('publishes the height it covers, and takes it back in the flow and when it goes', async () => {
    const fixture = await mount();
    const root = document.documentElement;
    expect(root.style.getPropertyValue(SIZE)).toBe(`${bar().getBoundingClientRect().height}px`);

    fixture.componentInstance.position.set('static');
    await settled();
    expect(root.style.getPropertyValue(SIZE)).toBe('');

    fixture.componentInstance.position.set('fixed');
    await settled();
    expect(root.style.getPropertyValue(SIZE)).not.toBe('');

    fixture.destroy();
    expect(root.style.getPropertyValue(SIZE)).toBe('');
  });

  it('opens the sheet over the page and closes it on a destination', async () => {
    await mount();
    const more = document.querySelector<HTMLElement>('[slTabBarMore] > button')!;

    more.click();
    await settled();
    const row = document.querySelector<HTMLElement>('[slTabBarMoreList] [slTabBarLink]')!;
    expect(row.getBoundingClientRect().bottom).toBeLessThanOrEqual(innerHeight);
    expect(more.getAttribute('aria-expanded')).toBe('true');

    row.click();
    await settled();
    expect(more.getAttribute('aria-expanded')).toBe('false');
    expect(more.hasAttribute('data-current')).toBe(true);
  });
});

async function mount() {
  await page.viewport(390, 700);
  const fixture = TestBed.createComponent(Host);
  fixture.autoDetectChanges();
  await settled();

  return fixture;
}

function bar() {
  return document.querySelector<HTMLElement>('[slTabBar]')!;
}

/** A finger's scroll: one step a frame, then the time the slide takes to finish. */
async function scrollIn(distance: number, steps = 10) {
  for (let step = 0; step < steps; step += 1) {
    scrollBy(0, distance / steps);
    await new Promise(requestAnimationFrame);
  }

  await settled();
}

/** The spring of the way in is the longest of the bar's motions. */
function settled() {
  return new Promise((resolve) => setTimeout(resolve, 800));
}
