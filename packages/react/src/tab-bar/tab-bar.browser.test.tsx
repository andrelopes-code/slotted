import { cleanup, render } from '@testing-library/react';
import { page } from 'vitest/browser';
import { afterEach, describe, expect, it } from 'vitest';

import { AppShell, AppShellBanner, AppShellMain } from '../app-shell';
import { Glyph, Icon } from '../icon';

import { TabBar } from './tab-bar';
import { TabBarBadge, TabBarIcon, TabBarItem, TabBarLabel } from './tab-bar-item';
import type { TabBarProps } from './tab-bar.types';

const NAMES = ['Overview', 'Orders', 'Deliveries', 'Customers'];
const PHONE = [390, 700] as const;

afterEach(() => {
  cleanup();
  scrollTo(0, 0);
});

describe('a bar at the end of a long page', () => {
  it('takes the focus without moving the page', async () => {
    await page.viewport(...PHONE);
    draw({ hideOnScroll: true });
    await settled();

    for (const link of links()) {
      link.focus();
      await settled();
    }

    expect(scrollY).toBe(0);
  });

  it('keeps clear what the browser scrolls into view', async () => {
    await page.viewport(...PHONE);
    draw({});
    await settled();

    document.querySelector('[data-row="30"]')?.scrollIntoView({ block: 'nearest' });
    await settled();

    const row = box('[data-row="30"]');

    expect(row.bottom).toBeLessThanOrEqual(box('[data-ui-tab-bar]').top + 0.5);
  });

  it('leaves the screen on the way down and is whole again at the end', async () => {
    await page.viewport(...PHONE);
    draw({ hideOnScroll: true });
    await settled();

    await scrollIn(600, 12);

    expect(box('[data-ui-tab-bar]').top).toBeGreaterThanOrEqual(innerHeight - 0.5);

    await scrollIn(-200, 6);

    expect(box('[data-ui-tab-bar]').bottom).toBeCloseTo(innerHeight, 0);

    scrollTo(0, document.documentElement.scrollHeight);
    await settled();

    expect(box('[data-ui-tab-bar]').bottom).toBeCloseTo(innerHeight, 0);
    expect(box('[data-row="39"]').bottom).toBeLessThanOrEqual(box('[data-ui-tab-bar]').top + 0.5);
  });
});

describe('a bar the application gives other measures', () => {
  const MEASURES: Record<string, Record<string, string>> = {
    'its own': {},
    'a taller bar': { 'min-block-size': '80px' },
    'a shorter bar': { 'min-block-size': '52px' },
    'a larger icon': { 'icon-size': '32px' },
    'larger words': { 'font-size': '18px' },
    'a wider gap': { gap: '10px' },
    'a pill of its own': { 'indicator-block-size': '44px', 'indicator-inline-size': '72px' },
    'all of them': { 'min-block-size': '96px', 'icon-size': '28px', 'font-size': '16px' },
  };

  for (const variant of ['band', 'floating'] as const) {
    for (const [name, hooks] of Object.entries(MEASURES)) {
      it(`keeps the content of the ${variant} in the middle: ${name}`, async () => {
        await page.viewport(...PHONE);
        draw({ position: 'static', style: hooked(hooks), variant });
        await settled();

        const bar = box(variant === 'band' ? '[data-ui-tab-bar]' : '[data-part-list]');
        const link = links()[0] as HTMLElement;
        const pill = getComputedStyle(link, '::before');
        const pillTop = link.getBoundingClientRect().top + parseFloat(pill.top);
        const icon = box('[data-part-icon]');
        const above = pillTop - bar.top;
        const below = bar.bottom - box('[data-part-label]').bottom;

        expect(Math.abs(above - below)).toBeLessThanOrEqual(1);
        expect(above).toBeGreaterThanOrEqual(1);
        expect(icon.top - pillTop).toBeGreaterThanOrEqual(5);
        expect(icon.top - pillTop).toBeCloseTo((parseFloat(pill.height) - icon.height) / 2, 1);
      });
    }
  }

  it('sizes the pill as it is told', async () => {
    await page.viewport(...PHONE);
    draw({ position: 'static', style: hooked(MEASURES['a pill of its own'] ?? {}) });
    await settled();

    const pill = getComputedStyle(links()[0] as HTMLElement, '::before');

    expect([pill.width, pill.height]).toEqual(['72px', '44px']);
  });
});

describe('one line, from 600 pixels', () => {
  it('stands the content of every destination in the middle of its pill', async () => {
    await page.viewport(900, 700);
    draw({ position: 'static' });
    await settled();

    for (const link of links()) {
      const frame = link.getBoundingClientRect();
      const parts = [...link.children].map((part) => part.getBoundingClientRect());
      const start = Math.min(...parts.map((part) => part.left)) - frame.left;
      const end = frame.right - Math.max(...parts.map((part) => part.right));

      expect(end, link.textContent).toBeCloseTo(start, 1);
    }
  });

  it('leaves the words inside a badge to the badge', async () => {
    await page.viewport(900, 700);
    draw({ position: 'static' });
    await settled();

    const badge = box('[data-ui-badge]');
    const words = box('[data-ui-badge] [data-part-label]');

    expect(words.left - badge.left).toBeCloseTo(badge.right - words.right, 1);
  });
});

describe('a bar that is a direct child of the shell', () => {
  it('stands whole in the last row of a phone, under what scrolls', async () => {
    await page.viewport(...PHONE);
    drawInShell();
    await settled();

    const bar = box('[data-ui-tab-bar]');

    expect(bar.height).toBeGreaterThanOrEqual(60);
    expect(box('[data-ui-tab-bar] [data-part-label]').bottom).toBeLessThanOrEqual(bar.bottom);
    expect(bar.bottom).toBeCloseTo(innerHeight, 0);
    expect(box('main').bottom).toBeLessThanOrEqual(bar.top + 0.5);
    expect(
      getComputedStyle(document.querySelector('[data-ui-tab-bar]') as Element)
        .borderBlockStartWidth,
    ).toBe('1px');
  });

  it('leaves from 600 pixels, where the column is back', async () => {
    await page.viewport(900, 700);
    drawInShell();
    await settled();

    expect(box('[data-ui-tab-bar]').height).toBe(0);
  });
});

function drawInShell() {
  render(
    <div style={{ blockSize: '100dvh' }}>
      <AppShell>
        <AppShellBanner>Northwind</AppShellBanner>
        <AppShellMain>
          <div style={{ blockSize: 2000 }} />
        </AppShellMain>
        <TabBar aria-label="Sections" defaultValue="Orders">
          {NAMES.map((name) => (
            <TabBarItem href={`#${name}`} key={name} value={name}>
              <TabBarLabel>{name}</TabBarLabel>
            </TabBarItem>
          ))}
        </TabBar>
      </AppShell>
    </div>,
  );
}

function draw(props: Partial<TabBarProps>) {
  render(
    <div>
      {Array.from({ length: 40 }, (_, index) => (
        <p data-row={index} key={index} style={{ blockSize: 50, margin: 0 }}>
          {index}
        </p>
      ))}

      <TabBar aria-label="Sections" defaultValue="Orders" {...props}>
        {NAMES.map((name) => (
          <TabBarItem href={`#${name}`} key={name} value={name}>
            <TabBarIcon>
              <Icon>
                <Glyph name="inbox" />
              </Icon>
            </TabBarIcon>
            <TabBarLabel>{name}</TabBarLabel>
            {name === 'Deliveries' && <TabBarBadge count={12} />}
          </TabBarItem>
        ))}
      </TabBar>
    </div>,
  );
}

function hooked(hooks: Record<string, string>) {
  return Object.fromEntries(
    Object.entries(hooks).map(([name, value]) => [`--slotted-tab-bar-${name}`, value]),
  );
}

function links() {
  return [...document.querySelectorAll<HTMLElement>('[data-ui-tab-bar] [data-part-link]')];
}

function box(selector: string) {
  return (document.querySelector(selector) as HTMLElement).getBoundingClientRect();
}

/** A finger's scroll: one step a frame, then the time the slide takes to finish. */
async function scrollIn(distance: number, steps: number) {
  for (let step = 0; step < steps; step += 1) {
    scrollBy(0, distance / steps);
    await new Promise(requestAnimationFrame);
  }

  await settled();
}

function settled() {
  return new Promise((resolve) => setTimeout(resolve, 500));
}
