import { cleanup, render, screen } from '@testing-library/react';
import type { CSSProperties } from 'react';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';

import { installControlHeights } from '../test/control-heights';
import { press } from '../test/press';
import { CommandPalette } from './command-palette';
import type { CommandPaletteItem } from './command-palette.types';

const ITEMS: CommandPaletteItem[] = [
  { id: 'inbox', label: 'Inbox', group: 'nav' },
  { id: 'projects', label: 'Projects', group: 'nav' },
  { id: 'deploy', label: 'Deploy to production', group: 'actions' },
];
const GROUPS = [
  { id: 'nav', label: 'Go to' },
  { id: 'actions', label: 'Actions' },
];

const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/**
 * Focus stays in the input while the palette is open: a press on a group
 * label or on the list's own space, with a mouse or a finger, leaves it there.
 * The press's default action used to blur the input, and focus rested on the
 * body, outside the modal dialog; on a phone the keyboard closed.
 */
describe('a press inside the open palette', () => {
  it.each(['mouse', 'touch'] as const)('keeps focus in the input, with a %s', async (pointer) => {
    render(<CommandPalette defaultOpen groups={GROUPS} items={ITEMS} />);
    const input = screen.getByRole('combobox');
    input.focus();
    await frame();
    expect(document.activeElement).toBe(input);

    const label = document.querySelector('[data-part="group-label"]') as HTMLElement;
    await press(label, pointer);
    expect(document.activeElement).toBe(input);

    /* The list's own space: a point inside it that no row covers. */
    const list = document.querySelector('[data-part="list"]') as HTMLElement;
    const rect = list.getBoundingClientRect();
    const point = { x: rect.left + rect.width / 2, y: rect.bottom - 2 };
    expect(document.elementFromPoint(point.x, point.y)).toBe(list);
    await press(list, pointer, point);
    expect(document.activeElement).toBe(input);
  });
});

/**
 * Escape in a real browser: Chromium holds a close watcher for the open
 * dialog, so the layer stack marks every Escape handled before the input
 * hears it. The input skipped any key already marked, so the palette never
 * closed by Escape in Chromium, though it did in jsdom.
 */
describe('Escape in the open palette', () => {
  afterEach(cleanup);

  it('clears the query, then closes', async () => {
    render(<CommandPalette defaultOpen items={ITEMS} />);
    const input = screen.getByRole('combobox');
    input.focus();
    await userEvent.keyboard('dep');

    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('combobox')).toHaveProperty('value', '');

    await userEvent.keyboard('{Escape}');
    await frame();
    expect(screen.queryByRole('combobox')).toBeNull();
  });

  /* A press on the scrim that closes nothing (`outsidePress="none"`) took
     focus off the input, and the input was the only place Escape was heard:
     the palette could not be left with the keyboard any more. */
  it('clears and closes when focus has left the input', async () => {
    render(<CommandPalette defaultOpen items={ITEMS} outsidePress="none" />);
    const input = screen.getByRole('combobox');
    input.focus();
    await userEvent.keyboard('dep');
    input.blur();
    expect(document.activeElement).not.toBe(input);

    await userEvent.keyboard('{Escape}');
    expect(screen.getByRole('combobox')).toHaveProperty('value', '');

    await userEvent.keyboard('{Escape}');
    await frame();
    expect(screen.queryByRole('combobox')).toBeNull();
  });
});

/**
 * A theme draws the palette as a material through the family's filter token;
 * unset, the panel filters nothing, and a reader who asked for less
 * transparency gets no filter whatever the theme set.
 */
describe('the backdrop filter', () => {
  afterEach(async () => {
    await cdp().send('Emulation.setEmulatedMedia', { features: [] });
  });

  function filter(token?: string) {
    render(
      <div
        style={
          token === undefined
            ? {}
            : { ['--slotted-command-palette-backdrop-filter' as string]: token }
        }
      >
        <CommandPalette groups={GROUPS} items={ITEMS} presentation="inline" />
      </div>,
    );
    const root = document.querySelector('[data-ui="command-palette"]') as HTMLElement;
    return getComputedStyle(root).backdropFilter;
  }

  it('is the theme’s token', () => {
    expect(filter('blur(9px)')).toBe('blur(9px)');
  });

  it('is none by default', () => {
    expect(filter()).toBe('none');
  });

  it('is none under reduced transparency', async () => {
    await cdp().send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }],
    });
    expect(filter('blur(9px)')).toBe('none');
  });
});

/**
 * A group label paints no surface at rest, so a translucent panel does not
 * draw a second layer under it, and fills only while rows pass under it.
 */
describe('a group label on a translucent panel', () => {
  const many: CommandPaletteItem[] = Array.from({ length: 40 }, (_, index) => ({
    id: `item-${index}`,
    label: `Item ${index}`,
    group: index < 30 ? 'nav' : 'actions',
  }));

  function open() {
    render(
      <div
        style={
          {
            '--slotted-command-palette-surface': 'rgba(255, 255, 255, 0.5)',
            '--slotted-command-palette-group-label-stuck-surface': 'rgb(1, 2, 3)',
          } as CSSProperties
        }
      >
        <CommandPalette groups={GROUPS} items={many} presentation="inline" />
      </div>,
    );

    return document.querySelector('[data-part="group-label"]') as HTMLElement;
  }

  it('is transparent while not stuck', async () => {
    const label = open();
    await frame();

    expect(label.hasAttribute('data-stuck')).toBe(false);
    expect(getComputedStyle(label).backgroundColor).toBe('rgba(0, 0, 0, 0)');
  });

  it('carries data-stuck and the stuck surface once rows pass under it', async () => {
    const label = open();
    const list = document.querySelector('[data-part="list"]') as HTMLElement;

    list.style.maxBlockSize = '200px';
    list.scrollTop = 200;
    for (let tries = 0; tries < 30 && !label.hasAttribute('data-stuck'); tries += 1) await frame();

    expect(label.hasAttribute('data-stuck')).toBe(true);
    expect(getComputedStyle(label).backgroundColor).toBe('rgb(1, 2, 3)');
  });
});

/* Under a material panel no stuck fill is right: the fallback is as translucent as the panel, and the
   rows were read through the label. */
describe('a stuck group label on a material panel', () => {
  const long: CommandPaletteItem[] = Array.from({ length: 40 }, (_, index) => ({
    id: `item-${index}`,
    label: `Item ${index} ${'MWMW '.repeat(8)}`,
    group: index < 30 ? 'nav' : 'actions',
  }));

  afterEach(async () => {
    await cdp().send('Emulation.setEmulatedMedia', { features: [] });
  });

  async function stuck(tokens: Record<string, string>) {
    render(
      <div style={{ background: 'linear-gradient(90deg, #c33, #36c)', ...tokens } as CSSProperties}>
        <CommandPalette groups={GROUPS} items={long} presentation="inline" />
      </div>,
    );
    const list = document.querySelector('[data-part="list"]') as HTMLElement;
    const label = document.querySelector('[data-part="group-label"]') as HTMLElement;

    list.style.maxBlockSize = '200px';
    list.scrollTop = 200;
    for (let tries = 0; tries < 30 && !label.hasAttribute('data-stuck'); tries += 1) await frame();

    return label;
  }

  const MATERIAL = {
    '--slotted-command-palette-backdrop-filter': 'blur(20px)',
    '--slotted-command-palette-surface': 'rgba(255, 255, 255, 0.68)',
    '--slotted-text': '#111111',
  };

  it('paints nothing over the panel but what the theme states for it', async () => {
    const plain = getComputedStyle(await stuck(MATERIAL));
    expect(plain.backgroundColor).toBe('rgba(0, 0, 0, 0)');
    expect(plain.backdropFilter).toBe('none');
    cleanup();

    const own = getComputedStyle(
      await stuck({
        ...MATERIAL,
        '--slotted-command-palette-group-label-stuck-backdrop-filter': 'blur(8px)',
      }),
    );
    expect(own.backdropFilter).toBe('blur(8px)');
  });

  it('filters nothing under reduced transparency', async () => {
    const label = await stuck({
      ...MATERIAL,
      '--slotted-command-palette-group-label-stuck-backdrop-filter': 'blur(8px)',
    });
    expect(getComputedStyle(label).backdropFilter).toBe('blur(8px)');

    await cdp().send('Emulation.setEmulatedMedia', {
      features: [{ name: 'prefers-reduced-transparency', value: 'reduce' }],
    });
    expect(getComputedStyle(label).backdropFilter).toBe('none');
  });

  it('leaves no row to read through it', async () => {
    const label = await stuck(MATERIAL);
    const rows = document.querySelector('[data-part="list"]')!;

    const beneath = await roughness(label, rows);

    expect(beneath.row).toBeGreaterThan(60);
    expect(beneath.label).toBeLessThan(12);
  });
});

/** The largest step of luminance between neighbouring pixels, in the label's band and in a row under it. */
async function roughness(label: Element, rows: Element) {
  const base64 = await page.screenshot({ element: document.documentElement, save: false });
  const image = new Image();
  image.src = `data:image/png;base64,${base64}`;
  await image.decode();
  const canvas = document.createElement('canvas');
  canvas.width = image.width;
  canvas.height = image.height;
  const context = canvas.getContext('2d')!;
  context.drawImage(image, 0, 0);
  const scale = image.width / document.documentElement.clientWidth;
  const band = label.getBoundingClientRect();
  const left = band.left + band.width / 2;

  const step = (top: number, height: number) => {
    const { data, width } = context.getImageData(
      Math.round(left * scale),
      Math.round(top * scale),
      Math.round((band.width / 3) * scale),
      Math.round(height * scale),
    );
    let largest = 0;
    for (let at = 4; at < data.length; at += 4) {
      if ((at / 4) % width === 0) continue;
      const luminance = (index: number) =>
        0.2126 * data[index]! + 0.7152 * data[index + 1]! + 0.0722 * data[index + 2]!;
      largest = Math.max(largest, Math.abs(luminance(at) - luminance(at - 4)));
    }

    return largest;
  };

  const inner = rows.getBoundingClientRect();
  return {
    label: step(band.top + 1, band.height - 2),
    row: step(band.bottom + 4, inner.bottom - band.bottom - 8),
  };
}

/**
 * On a touch screen the theme raises the small control height to the
 * comfortable target, and the full-screen header was that same height: the
 * close touched the header's top and its rule, and its fill covered the whole
 * header. The header keeps a step of air above and below the close at every
 * pointer.
 */
describe('the close of a full-screen palette', () => {
  let removeHeights = () => {};
  beforeEach(() => {
    removeHeights = installControlHeights();
  });
  afterEach(async () => {
    removeHeights();
    await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: true });
    await page.viewport(412, 915);
  });

  it.each([true, false])('stands inside the header, with touch %s', async (touch) => {
    await page.viewport(390, 844);
    await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: touch });
    render(<CommandPalette defaultOpen groups={GROUPS} items={ITEMS} presentation="dialog" />);
    await frame();

    const header = document.querySelector<HTMLElement>('[data-part="header"]')!;
    const close = header.querySelector<HTMLElement>('[data-part="close"]')!;
    const outer = header.getBoundingClientRect();
    const inner = close.getBoundingClientRect();
    const rule = parseFloat(getComputedStyle(header).borderBlockEndWidth);

    expect(matchMedia('(pointer: coarse)').matches).toBe(touch);
    expect(inner.height).toBeGreaterThan(0);
    expect(inner.top - outer.top).toBeGreaterThanOrEqual(4);
    expect(outer.bottom - rule - inner.bottom).toBeGreaterThanOrEqual(4);
  });
});
