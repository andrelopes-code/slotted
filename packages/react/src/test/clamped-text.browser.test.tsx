import { plainDate, plainDateTime } from '@slotted/core/date';
import { cleanup, render, screen } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { page } from 'vitest/browser';

import { Cascader } from '../cascader';
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem } from '../combobox';
import { EventCalendar } from '../event-calendar';
import { Bubble, BubbleContent } from '../message';
import {
  MultiSelect,
  MultiSelectContent,
  MultiSelectControl,
  MultiSelectItem,
} from '../multi-select';
import { NotificationCenter } from '../notification-center';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../select';

/** One face with its metrics overridden, so its capitals stand high or low in the line. */
const FACES = `
  @font-face { font-family: 'Top Heavy'; src: local('Liberation Sans');
    ascent-override: 110%; descent-override: 15%; line-gap-override: 0%; }
  @font-face { font-family: 'Bottom Heavy'; src: local('Liberation Sans');
    ascent-override: 80%; descent-override: 45%; line-gap-override: 0%; }
`;
const FONTS = ['Liberation Sans', 'Top Heavy', 'Bottom Heavy'];

const LINES = ['Hxg', 'gypsy', 'Hlfb', 'Hlfb', 'Hlfb'];

interface Case {
  readonly draw: (text: string) => ReactNode;
  /** The element that holds the text's lines and nothing else. */
  readonly label: string;
  /** Where the text is cut. */
  readonly lines: number;
  /** The mark whose middle is the middle of the first line's capitals. */
  readonly mark?: string;
  /** The role the text names, whose name is the text and nothing the stylesheet adds. */
  readonly role?: 'option' | 'treeitem';
}

const CASES: Record<string, Case> = {
  select: {
    draw: (text) => (
      <Select defaultOpen>
        <SelectTrigger aria-label="Probe">
          <SelectValue />
        </SelectTrigger>
        <SelectContent>
          <SelectItem icon={<i />} value="a">
            {text}
          </SelectItem>
        </SelectContent>
      </Select>
    ),
    label: '[data-part-item] > [data-part-label]',
    lines: 2,
    mark: '[data-part-item] > [data-part-icon]',
    role: 'option',
  },
  combobox: {
    draw: (text) => (
      <Combobox defaultOpen>
        <ComboboxInput aria-label="Probe" />
        <ComboboxContent>
          <ComboboxItem icon={<i />} value="a">
            {text}
          </ComboboxItem>
        </ComboboxContent>
      </Combobox>
    ),
    label: '[data-part-item] > [data-part-label]',
    lines: 2,
    mark: '[data-part-item] > [data-part-icon]',
    role: 'option',
  },
  'multi-select': {
    draw: (text) => (
      <MultiSelect defaultOpen items={[{ label: text, value: 'a' }]}>
        <MultiSelectControl aria-label="Probe" />
        <MultiSelectContent>
          <MultiSelectItem icon={<i />} value="a">
            {text}
          </MultiSelectItem>
        </MultiSelectContent>
      </MultiSelect>
    ),
    label: '[data-part-item] > [data-part-label]',
    lines: 2,
    mark: '[data-part-item] > [data-part-icon]',
    role: 'option',
  },
  cascader: {
    draw: (text) => (
      <Cascader
        aria-label="Probe"
        defaultOpen
        getChildren={(node: Probe) => node.children}
        getKey={(node: Probe) => node.id}
        getLabel={(node: Probe) => node.name}
        nodes={[{ id: 'a', name: text, children: [{ id: 'b', name: 'Leaf' }] }]}
      />
    ),
    label: '[data-part-node] > [data-part-label]',
    lines: 2,
    mark: '[data-part-node] > [data-part-expander]',
    role: 'treeitem',
  },
  'notification-center': {
    draw: (text) => (
      <NotificationCenter
        items={[{ key: 'a', read: false, time: '2026-09-17T09:55:00Z', title: text }]}
        now={Date.parse('2026-09-17T10:20:00Z')}
        timeZone="UTC"
      />
    ),
    label: '[data-part-item] [data-part-content] > [data-part-title]',
    lines: 2,
  },
  'event-calendar': {
    draw: (text) => {
      const day = plainDate(2026, 10, 14);
      return (
        <div style={{ inlineSize: 600 }}>
          <EventCalendar
            aria-label="Probe"
            defaultDate={day}
            defaultView="day"
            events={[
              {
                id: 'timed',
                title: text,
                start: plainDateTime(day, { hour: 9, minute: 0, second: 0 }),
                end: plainDateTime(day, { hour: 13, minute: 0, second: 0 }),
              },
            ]}
            locale="en-US"
          />
        </div>
      );
    },
    label: '[data-part-column] > [data-part-event] > [data-part-event-title]',
    lines: 3,
  },
  message: {
    draw: (text) => (
      <Bubble maxLines={2}>
        <BubbleContent>{text}</BubbleContent>
      </Bubble>
    ),
    label: '[data-part-bubble] > [data-part-content]',
    lines: 2,
  },
};

let style: HTMLStyleElement;

beforeAll(async () => {
  style = document.createElement('style');
  /* The line breaks of the probe text are the lines. */
  style.textContent = `${FACES} [data-probe] :is([data-part-label], [data-part-title],
    [data-part-event-title], [data-part-content]) { white-space: pre-line !important; }`;
  document.head.append(style);
  await Promise.all(FONTS.map((font) => document.fonts.load(`13px '${font}'`)));
});

afterAll(() => style.remove());

/**
 * A line clamp and `text-box` on one element: Chromium added seven pixels to a text of exactly the
 * clamp's lines and drew the top of the line after a cut, and WebKit and Firefox trimmed nothing
 * and kept the padding that pays for the trim, so an option of one line stood 13 pixels taller.
 */
describe.each(Object.entries(CASES))('the clamped text of %s', (_, probe) => {
  describe.each(FONTS)('in %s', (font) => {
    it.each([1, probe.lines, LINES.length])('draws whole lines for a text of %i', (count) => {
      const { label, lineHeight } = draw(probe, font, count);
      const lines = Math.min(count, probe.lines);

      expect(innerHeight(label)).toBeCloseTo(lines * lineHeight, 0);
    });

    it('draws nothing of the line after the cut', () => {
      const { label } = draw(probe, font, LINES.length);
      /* An engine that knows the unprefixed `line-clamp`, as WebKit 27 does, makes no box for that line. */
      const unmade = CSS.supports('line-clamp', '3') ? Infinity : Number.NaN;

      expect(lineTops(label)[probe.lines] ?? unmade).toBeGreaterThanOrEqual(
        innerBottom(label) - 0.5,
      );
    });

    it.runIf(probe.mark)('stands its first capitals on the middle of the mark', () => {
      for (const count of [1, probe.lines, LINES.length]) {
        const { label } = draw(probe, font, count);
        const mark = document.querySelector(probe.mark!)!.getBoundingClientRect();

        expect(capitalsMiddle(label)).toBeCloseTo((mark.top + mark.bottom) / 2, 0);
        cleanup();
      }
    });
  });

  it.runIf(probe.role)('names its row by the text alone', () => {
    draw(probe, FONTS[0]!, 1);

    expect(page.getByRole(probe.role!, { exact: true, name: LINES[0]! }).elements()).toHaveLength(
      1,
    );
    expect(screen.getAllByRole(probe.role!, { name: LINES[0]! })).toHaveLength(1);
  });
});

interface Probe {
  readonly id: string;
  readonly name: string;
  readonly children?: readonly Probe[];
}

function draw(probe: Case, font: string, lines: number) {
  document.body.toggleAttribute('data-probe', true);
  document.body.style.setProperty('--slotted-font-family-sans', `'${font}'`);
  document.body.style.fontFamily = `'${font}'`;
  render(probe.draw(LINES.slice(0, lines).join('\n')));
  const label = document.querySelector<HTMLElement>(probe.label)!;

  return { label, lineHeight: Number.parseFloat(getComputedStyle(label).lineHeight) };
}

/** The height the lines are given: the bubble's content carries the bubble's own padding. */
function innerHeight(label: HTMLElement): number {
  return innerBottom(label) - label.getBoundingClientRect().top - bubblePadding(label);
}

function innerBottom(label: HTMLElement): number {
  return label.getBoundingClientRect().bottom - bubblePadding(label);
}

function bubblePadding(label: HTMLElement): number {
  if (!label.matches('[data-ui-message] *')) return 0;
  const probe = document.createElement('i');
  probe.style.cssText = 'display:block;position:absolute;block-size:var(--_pad-block)';
  label.append(probe);
  const height = probe.getBoundingClientRect().height;
  probe.remove();

  return height;
}

/** Where each line's letters start: a line break has a box of its own on its line. */
function lineTops(label: HTMLElement): number[] {
  const range = document.createRange();
  range.selectNodeContents(firstText(label));

  return [...new Set([...range.getClientRects()].map((rect) => rect.top))].sort((a, b) => a - b);
}

/** Half a cap over the baseline, which an empty inline block at the start of the text stands on. */
function capitalsMiddle(label: HTMLElement): number {
  const probe = document.createElement('span');
  probe.style.cssText = 'display:inline-block;inline-size:0;block-size:1cap';
  firstText(label).parentNode!.prepend(probe);
  const { top, bottom } = probe.getBoundingClientRect();
  probe.remove();

  return (top + bottom) / 2;
}

function firstText(label: HTMLElement): Node {
  return document.createTreeWalker(label, NodeFilter.SHOW_TEXT).nextNode()!;
}
