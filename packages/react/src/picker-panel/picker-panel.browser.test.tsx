import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';
import { render } from '@testing-library/react';
import { cdp, page, userEvent } from 'vitest/browser';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { cloneElement } from 'react';
import type { ReactElement } from 'react';

import { DatePicker, DatePickerDefaultsProvider } from '../date-picker';
import { DateRangePicker } from '../date-range-picker';
import { DateTimePicker } from '../datetime-picker';
import { DateTimeRangePicker } from '../datetime-range-picker';
import { TimePicker } from '../time-picker';
import { TimeRangePicker } from '../time-range-picker';
import { paintedGripRadii } from '../test/grip';

const day = (date: number) => plainDate(2026, 11, date);
const at = (date: number, hour: number) => plainDateTime(day(date), plainTime(hour));
const RUN = { start: at(27, 17), end: at(30, 22) };
const DAYS = { start: day(27), end: day(30) };
const TIMES = { start: plainTime(9), end: plainTime(22, 45) };
const US = { defaultOpen: true, hourCycle: 12, locale: 'en-US' } as const;

const PICKERS: [string, ReactElement][] = [
  ['date', <DatePicker defaultOpen presets={[preset(day(30))]} />],
  ['time', <TimePicker {...US} />],
  ['date-range', <DateRangePicker defaultOpen defaultValue={DAYS} presets={[preset(DAYS)]} />],
  ['datetime', <DateTimePicker {...US} presets={[preset(at(30, 14))]} />],
  ['time-range', <TimeRangePicker {...US} defaultValue={TIMES} />],
  ['datetime-range', <DateTimeRangePicker {...US} defaultValue={RUN} />],
];

/* One module of 280 for a day or a time, two for both or for a run, beside a rail
   of 148, and the two edges of the surface. */
const WIDTHS: Record<string, number> = {
  date: 430,
  time: 430,
  'date-range': 710,
  datetime: 710,
  'time-range': 710,
  'datetime-range': 710,
};

describe('the panel of a picker', () => {
  beforeEach(async () => {
    await page.viewport(1440, 1000);
  });
  afterEach(async () => {
    await page.viewport(412, 915);
    await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: true });
  });

  it.each(PICKERS)('%s keeps its grid, and nothing in it scrolls', (kind, picker) => {
    render(picker);
    const { offsetWidth, scrollHeight, clientHeight } = surface();

    expect(offsetWidth).toBe(WIDTHS[kind]);
    expect(scrollHeight).toBe(clientHeight);
  });

  it.each(PICKERS)('%s is one column of a phone', async (_, picker) => {
    await page.viewport(390, 844);
    render(picker);

    expect(surface().offsetWidth).toBeLessThanOrEqual(390);
    expect(document.documentElement.scrollWidth).toBe(390);
  });

  it.each(PICKERS)(
    '%s stays anchored on a phone under presentation="popover"',
    async (_, picker) => {
      await page.viewport(390, 844);
      render(
        cloneElement(picker as ReactElement<{ presentation?: string }>, {
          presentation: 'popover',
        }),
      );
      const layer = document.querySelector<HTMLElement>(
        '[data-ui="picker-panel"][data-part="positioner"]',
      );

      expect(layer?.dataset['presentation']).toBe('popover');
      expect(document.querySelector('[data-part="content"][aria-modal]')).toBeNull();
      expect(document.querySelector('[data-part="grip"]')).toBeNull();
    },
  );

  it('stays anchored on a phone for every picker under a provider that says popover', async () => {
    await page.viewport(390, 844);
    render(
      <DatePickerDefaultsProvider presentation="popover">
        <DatePicker defaultOpen />
      </DatePickerDefaultsProvider>,
    );

    expect(document.querySelector('[data-presentation="popover"]')).not.toBeNull();
    expect(document.querySelector('[data-presentation="sheet"]')).toBeNull();
  });

  it('draws no footer in a sheet with nothing to say and nothing to press', async () => {
    await page.viewport(390, 844);
    render(<DatePicker defaultOpen defaultValue={day(25)} />);

    expect(document.querySelector('[data-presentation="sheet"]')).not.toBeNull();
    expect(document.querySelector('[data-part="footer"]')).toBeNull();
  });

  it('draws the grip of a sheet with round ends, as the grip of a drawer', async () => {
    await page.viewport(390, 844);
    render(<DatePicker defaultOpen />);
    const grip = document.querySelector<HTMLElement>('[data-part="grip"]')!;
    const { corners, half } = paintedGripRadii(grip);

    expect(half).toBeGreaterThan(0);
    for (const corner of corners) {
      expect(corner.inline).toBeCloseTo(half, 2);
      expect(corner.block).toBeCloseTo(half, 2);
    }
  });

  it('keeps each shortcut in reach where the room under the field is short', async () => {
    await page.viewport(390, 900);
    /* A mouse: the context of the suite has a touch screen, which is a coarse pointer. */
    await cdp().send('Emulation.setTouchEmulationEnabled', { enabled: false });
    render(
      <div style={{ paddingBlockStart: 430 }}>
        <DatePicker
          aria-label="Entry date"
          defaultOpen
          defaultValue={day(25)}
          presets={[{ label: 'Yesterday', value: day(24) }]}
        />
      </div>,
    );
    await expect.poll(() => document.querySelector('[data-positioned]')).not.toBeNull();

    const presets = [...document.querySelectorAll<HTMLElement>('[data-part="preset"]')];
    expect(presets).toHaveLength(2);
    for (const preset of presets) {
      preset.scrollIntoView({ block: 'nearest' });
      expect(visibleBlockSize(preset)).toBeGreaterThanOrEqual(44);
    }
  });
});

/**
 * The sheet of a picker stood at the bottom edge at once, over a page that
 * was not dimmed and still took presses: no scrim, not modal, no slide.
 */
describe('the sheet of a picker', () => {
  beforeEach(async () => {
    await page.viewport(412, 839);
    for (const [name, value] of SHEET_TOKENS)
      document.documentElement.style.setProperty(name, value);
  });
  afterEach(async () => {
    document.documentElement.removeAttribute('style');
    await page.viewport(412, 915);
  });

  it('is modal over a scrim, slides in, and closes on a press on the scrim', async () => {
    render(
      <>
        <button type="button">On the page</button>
        <DatePicker aria-label="Due date" />
      </>,
    );
    const trigger = document.querySelector<HTMLElement>('[data-part="trigger"]')!;
    await userEvent.click(trigger);
    const pressed = performance.now();
    await vi.waitFor(() => expect(positioner()?.hasAttribute('data-open')).toBe(true));
    const panel = surface();
    const scrim = positioner()!.querySelector<HTMLElement>(':scope > [data-part="backdrop"]')!;
    while (performance.now() - pressed < 150) await frame();

    expect(getComputedStyle(panel).transform).not.toBe('none');
    expect(positioner()!.dataset['presentation']).toBe('sheet');
    /* The sheet's scrim paints in a layer the scroll dims. */
    expect(getComputedStyle(scrim, '::before').backgroundColor).toBe('rgba(1, 2, 3, 0.5)');
    expect(getComputedStyle(scrim).backdropFilter).toBe('blur(6px)');
    expect(panel.getAttribute('aria-modal')).toBe('true');
    expect(panel.contains(document.activeElement)).toBe(true);
    expect(document.querySelector('button:not([data-part])')!.closest('[inert]')).not.toBeNull();

    await arrived();
    expect(getComputedStyle(panel).transform).toBe('none');
    expect(Math.round(panel.getBoundingClientRect().bottom)).toBe(window.innerHeight);

    await userEvent.click(scrim, { position: { x: 206, y: 20 } });
    await vi.waitFor(() => expect(positioner()).toBeNull());

    expect(document.activeElement).toBe(trigger);
    expect(document.querySelector('[inert]')).toBeNull();
  });

  /* A hand pulling the sheet down scrolls the panel under its footer, which stays on the foot of the screen. */
  it('keeps its footer over the field of a time that scrolls under it', async () => {
    render(<DateTimePicker {...US} defaultOpen={false} aria-label="Pickup" />);
    await userEvent.click(document.querySelector<HTMLElement>('[data-part="trigger"]')!);
    await vi.waitFor(() => expect(positioner()?.hasAttribute('data-open')).toBe(true));
    await arrived();
    const layer = positioner()!;
    const value = layer.querySelector<HTMLElement>('[data-part="time-value"]')!;
    const footer = layer.querySelector<HTMLElement>('[data-part="footer"]')!;

    layer.style.scrollSnapType = 'none';
    layer.scrollTop -= footer.getBoundingClientRect().top - value.getBoundingClientRect().top + 8;
    await frame();
    const box = value.getBoundingClientRect();

    expect(box.top).toBeGreaterThan(footer.getBoundingClientRect().top);
    expect(footer.contains(document.elementFromPoint(box.left + 4, box.top + 4))).toBe(true);
  });

  it('slides out on the exit tokens when it closes', async () => {
    render(<DatePicker aria-label="Due date" />);
    await userEvent.click(document.querySelector<HTMLElement>('[data-part="trigger"]')!);
    await vi.waitFor(() => expect(positioner()?.hasAttribute('data-open')).toBe(true));
    await arrived();
    const rest = surface().getBoundingClientRect().top;

    await userEvent.keyboard('{Escape}');
    await frame();
    await frame();
    const panel = surface();
    const [slide] = panel.getAnimations();

    expect(positioner()!.hasAttribute('data-open')).toBe(false);
    expect(slide?.effect?.getComputedTiming()).toMatchObject({ duration: 300, easing: 'linear' });
    expect(panel.getBoundingClientRect().top).toBeGreaterThan(rest);
    expect(panel.getBoundingClientRect().top).toBeLessThan(window.innerHeight);
    await vi.waitFor(() => expect(positioner()).toBeNull());
  });
});

/** The theme's sheet tokens, which the test document does not load. */
const SHEET_TOKENS = [
  ['--slotted-sheet-scrim', 'rgb(1 2 3 / 0.5)'],
  ['--slotted-sheet-scrim-backdrop-filter', 'blur(6px)'],
  ['--slotted-sheet-slide-duration', '400ms'],
  ['--slotted-sheet-slide-easing', 'linear'],
  ['--slotted-sheet-exit-duration', '300ms'],
  ['--slotted-sheet-exit-easing', 'linear'],
  ['--slotted-duration-short', '120ms'],
  ['--slotted-duration-long', '320ms'],
  ['--slotted-easing-exit', 'linear'],
  ['--slotted-easing-standard', 'linear'],
] as const;

const frame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));

/** The sheet has risen to its rest: laid out, and no travel in flight. */
async function arrived() {
  await vi.waitFor(() => {
    expect(positioner()!.hasAttribute('data-sheet-ready')).toBe(true);
    expect(positioner()!.hasAttribute('data-sheet-moving')).toBe(false);
  });
  await frame();
}

function positioner() {
  return document.querySelector<HTMLElement>('[data-part="positioner"]');
}

function preset<V>(value: V) {
  return { label: 'A shortcut', value };
}

/** How much of a shortcut can be pressed: a point of it answers as the shortcut itself. */
/**
 * The rows a press reaches the shortcut on. A pill drawn shorter than a finger keeps a press area
 * of a finger's size around it, so the rows are read past its drawn box, a reach away on each side.
 */
function visibleBlockSize(preset: HTMLElement) {
  const { height, left, top, width } = preset.getBoundingClientRect();
  const reach = 22;
  const rows = Array.from(
    { length: Math.round(height) + 2 * reach },
    (_, row) => top - reach + row + 0.5,
  );

  return rows.filter((y) => preset.contains(document.elementFromPoint(left + width / 2, y))).length;
}

function surface() {
  return document.querySelector<HTMLElement>('[data-part="content"]')!;
}
