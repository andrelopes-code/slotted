import '@slotted/styles/column-manager/column-manager.css';
import { render } from '@testing-library/react';
import type { ReactNode } from 'react';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';

import { plainDate, plainDateTime, plainTime } from '@slotted/core/date';

import { Button } from '../button';
import { Calendar } from '../calendar';
import { Clock } from '../clock';
import { ColorPicker } from '../color-picker';
import { CommandPalette } from '../command-palette';
import { Combobox, ComboboxContent, ComboboxInput, ComboboxItem } from '../combobox';
import { CurrencyField } from '../currency-field';
import { DateField } from '../date-field';
import { DataGrid } from '../data-grid';
import { DateTimeField } from '../datetime-field';
import { EntityPicker } from '../entity-picker';
import { MultiSelect, MultiSelectContent, MultiSelectControl } from '../multi-select';
import { NumberField } from '../number-field';
import { TagsInput } from '../tags-input';
import { TextField } from '../text-field';
import { TimeField } from '../time-field';
import { atPixelRatio, inkSpan, paint } from './ink';

/**
 * Faces whose vertical metrics disagree. An `input` centers its line box, and
 * where a face puts its capitals inside that box is the face's own choice:
 * Geist drew a field's value 1.5 pixels above the middle at `md`, and a face
 * with a tall ascent drew it 2 pixels below. The last three are one face with
 * its metrics overridden, so nothing but the metrics changes.
 */
const FACES = `
  @font-face { font-family: 'Top Heavy'; src: local('Liberation Sans');
    ascent-override: 125%; descent-override: 15%; line-gap-override: 0%; }
  @font-face { font-family: 'Bottom Heavy'; src: local('Liberation Sans');
    ascent-override: 70%; descent-override: 55%; line-gap-override: 0%; }
  @font-face { font-family: 'Wide Gap'; src: local('Liberation Sans');
    line-gap-override: 40%; }
`;

const FONTS = [
  'Liberation Sans',
  'Liberation Mono',
  'Liberation Serif',
  'Top Heavy',
  'Bottom Heavy',
  'Wide Gap',
];

const SIZES = ['sm', 'md', 'lg'] as const;

type Size = (typeof SIZES)[number];

/**
 * A value of flat capitals or lining figures: its ink is the cap height, top
 * to baseline. `text` is the element whose box bounds the reading across the
 * line, and `frame` the box the value is centered in. `across` says which
 * part of the line is read: its `start`, its `end` for figures drawn against
 * the end past a currency sign that reaches above and below the capitals, or
 * the `whole` of a tile whose figures are centered in it.
 */
type Across = 'start' | 'end' | 'whole';

type Case = readonly [
  name: string,
  text: string,
  frame: string,
  draw: (size: Size) => ReactNode,
  across?: Across,
];

const CASES: readonly Case[] = [
  [
    'text field',
    '[data-part-input]',
    '[data-ui-text-field]',
    (size) => <TextField aria-label="Probe" defaultValue="HEH" size={size} />,
  ],
  [
    'combobox',
    '[data-part-input]',
    '[data-ui-combobox]',
    (size) => (
      <Combobox defaultInputValue="HEH" defaultValue="HEH" size={size}>
        <ComboboxInput aria-label="Probe" />
        <ComboboxContent>
          <ComboboxItem value="HEH">HEH</ComboboxItem>
        </ComboboxContent>
      </Combobox>
    ),
  ],
  [
    'number field',
    '[data-part-input]',
    '[data-ui-number-field]',
    (size) => <NumberField aria-label="Probe" defaultValue={111} size={size} />,
  ],
  [
    'currency field',
    '[data-part-input]',
    '[data-ui-currency-field]',
    (size) => <CurrencyField aria-label="Probe" currency="USD" defaultValue={111} size={size} />,
    'end',
  ],
  [
    'date field',
    '[data-part-segment]',
    '[data-ui-date-field][data-part-root]',
    (size) => <DateField aria-label="Probe" defaultValue={plainDate(2011, 11, 11)} size={size} />,
  ],
  [
    'time field',
    '[data-part-segment]',
    '[data-ui-time-field][data-part-root]',
    (size) => (
      <TimeField
        aria-label="Probe"
        defaultValue={{ hour: 11, minute: 11, second: 0 }}
        hourCycle={24}
        size={size}
      />
    ),
  ],
  [
    'datetime field',
    '[data-part-segment]',
    '[data-ui-datetime-field][data-part-root]',
    (size) => (
      <DateTimeField
        aria-label="Probe"
        defaultValue={plainDateTime(plainDate(2011, 11, 11), plainTime(11, 11))}
        locale="en-US"
        size={size}
      />
    ),
  ],
  [
    'entity picker',
    '[data-part-input]',
    '[data-ui-entity-picker] > [data-part-control]',
    (size) => <EntityPicker aria-label="Probe" items={[]} placeholder="HEH" size={size} />,
  ],
  [
    'entity picker of several',
    '[data-part-field] > [data-part-input]',
    '[data-ui-entity-picker] [data-part-field]',
    (size) => (
      <EntityPicker
        aria-label="Probe"
        items={[]}
        placeholder="HEH"
        selectionMode="multiple"
        size={size}
      />
    ),
  ],
  [
    'multi select',
    '[data-part-input]',
    '[data-ui-multi-select] [data-part-field]',
    (size) => (
      <MultiSelect items={[]} size={size}>
        <MultiSelectControl aria-label="Probe" placeholder="HEH" />
        <MultiSelectContent />
      </MultiSelect>
    ),
  ],
  [
    'tags input',
    '[data-part-input]',
    '[data-ui-tags-input] [data-part-field]',
    (size) => <TagsInput aria-label="Probe" placeholder="HEH" size={size} />,
  ],
];

/** A tile of a grid of choices: one size, set by the control scale of the density. */
const TILES: readonly Case[] = [
  [
    'column manager trigger count',
    '[data-part-count]',
    '[data-part-count]',
    /* The trigger's markup as the binding writes it, without a manager to count. */
    () => (
      <Button data-column-manager-trigger="">
        Columns
        <span aria-hidden="true" data-part="count" data-part-count="">
          11
        </span>
      </Button>
    ),
    'whole',
  ],
  [
    'calendar day',
    '[data-part-cell]:not([data-outside-month], [data-selected]) [data-part-day]',
    '[data-part-cell]:not([data-outside-month], [data-selected]) [data-part-day]',
    () => <Calendar aria-label="Probe" defaultFocusedDate={plainDate(2011, 11, 11)} />,
    'whole',
  ],
  [
    'calendar year',
    '[data-part-period]:not([data-selected])',
    '[data-part-period]:not([data-selected])',
    () => <Calendar aria-label="Probe" defaultValue={plainDate(2011, 11, 11)} defaultView="year" />,
    'whole',
  ],
  [
    'clock hour',
    '[data-part-hour]:not([data-selected], [data-now])',
    '[data-part-hour]:not([data-selected], [data-now])',
    () => <Clock aria-label="Probe" defaultValue={plainTime(14, 30)} />,
    'whole',
  ],
  [
    'data grid cell',
    '[data-part-cell] > span:not([data-ui], [data-part])',
    '[data-part-cell]',
    () => (
      <DataGrid
        aria-label="Probe"
        columns={[{ id: 'code', label: 'Code', accessor: 'code' }]}
        rowKey="id"
        rows={[{ id: 'a', code: 'HEH' }]}
      />
    ),
  ],
  [
    'command palette search',
    '[data-part-header] > [data-part-input]',
    '[data-part-header]',
    () => (
      <CommandPalette
        footer={null}
        items={[]}
        messages={{ placeholder: 'HEH' }}
        presentation="inline"
      />
    ),
  ],
  [
    'color picker notation',
    '[data-part-format] [data-part-format-label]',
    '[data-part-format]',
    () => <ColorPicker defaultValue="#2563EB" />,
  ],
  [
    'color picker contrast sample',
    '[data-part-contrast-sample]',
    '[data-part-contrast-sample]',
    () => <ColorPicker contrastWith="#FFFFFF" defaultValue="#64748B" />,
    'whole',
  ],
  [
    'color picker contrast ratio',
    '[data-part-contrast-ratio]',
    '[data-part-contrast]',
    () => <ColorPicker contrastWith="#FFFFFF" defaultValue="#64748B" />,
  ],
  [
    'color picker contrast level',
    '[data-part-contrast-level]',
    '[data-part-contrast-level]',
    () => <ColorPicker contrastWith="#FFFFFF" defaultValue="#64748B" />,
    'whole',
  ],
];

let style: HTMLStyleElement;

beforeAll(async () => {
  style = document.createElement('style');
  style.textContent = FACES;
  document.head.append(style);
  await Promise.all(FONTS.map((font) => document.fonts.load(`13px '${font}'`, 'HEH')));
});

afterAll(() => {
  style.remove();
  withFace(null);
});

describe.each(CASES)('the value of a %s', (...entry) => {
  /* `each` types every position of a tuple as the union of all of them. */
  const [, text, frame, draw, across] = entry as unknown as Case;

  describe.each(SIZES)('at %s', (size) => {
    it.each(FONTS)('is centered on its capitals in %s', async (font) => {
      await expectCentered(font, draw(size), text, frame, across);
    });
  });
});

describe.each(TILES)('the figures of a %s', (...entry) => {
  const [, text, frame, draw, across] = entry as unknown as Case;

  it.each(FONTS)('are centered on their capitals in %s', async (font) => {
    await expectCentered(font, draw('md'), text, frame, across);
  });
});

async function expectCentered(
  font: string,
  node: ReactNode,
  text: string,
  frame: string,
  across: Across = 'start',
): Promise<void> {
  withFace(font);
  const { container } = render(<div style={{ padding: 16 }}>{node}</div>);
  /* The capture waits for every face load the render started, and for a frame drawn after. */
  await document.fonts.ready;
  await new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

  const offset = await atPixelRatio(2, async () => {
    const painted = await paint();
    const surface = container.querySelector(frame)!;
    /* A pixel clear of the border: at a fractional position its antialiased
       row would be read as the ground. A frame with a rule on one side only
       (a header) is centered between its two inner edges. */
    const frameStyle = getComputedStyle(surface);
    const edge = parseFloat(frameStyle.borderTopWidth) + 1;
    const foot = parseFloat(frameStyle.borderBottomWidth) + 1;
    const outer = surface.getBoundingClientRect();
    const word = container.querySelector(text)!.getBoundingClientRect();
    /* Across the line, the value's own box; down it, the frame's inside,
       so a value that leaves its line box is still read whole. */
    /* A whole tile is read clear of its rounded corners, where the page shows
       through and a painted ground would read as ink. */
    const width = across === 'whole' ? word.width - 8 : Math.min(word.width, 24);
    const box = new DOMRect(
      across === 'end' ? word.right - width : word.left + (across === 'whole' ? 4 : 0),
      outer.top + edge,
      width,
      outer.height - edge - foot,
    );
    const ink = inkSpan(painted, box);

    /* CSS reaches a face's capitals only through the height it declares. A
       hinted face can draw them shorter (Liberation Serif at 12px: 7.94px
       declared, 7.5px drawn), and the ink then centers half the difference
       below where the layout puts the capitals. */
    const drawn = ink.bottom - ink.top;
    const lowered = (declaredCap(container.querySelector(text)!) - drawn) / 2;

    return Number((ink.center - (box.top + box.bottom) / 2 - lowered).toFixed(2));
  });

  /* A line of text is drawn on a whole pixel: up to half a pixel off where
     its layout puts it, against a box. */
  expect(Math.abs(offset), `offset ${String(offset)}`).toBeLessThanOrEqual(0.55);
}

/** The cap height the element's face declares, at its size and weight. */
function declaredCap(element: Element): number {
  const style = getComputedStyle(element);
  const probe = document.createElement('span');
  probe.style.cssText = 'position:absolute;display:inline-block;inline-size:0;block-size:1cap;';
  probe.style.fontFamily = style.fontFamily;
  probe.style.fontSize = style.fontSize;
  probe.style.fontWeight = style.fontWeight;
  document.body.append(probe);
  const cap = probe.getBoundingClientRect().height;
  probe.remove();

  return cap;
}

/** Sets every face token the families read, and the inherited face, on the document. */
function withFace(font: string | null): void {
  const root = document.documentElement.style;
  for (const property of [
    '--slotted-control-font-family',
    '--slotted-font-family-heading',
    '--slotted-font-family-sans',
    'font-family',
  ]) {
    if (font === null) root.removeProperty(property);
    else root.setProperty(property, `'${font}'`);
  }
}
