import { render } from '@testing-library/react';
import { page, userEvent } from 'vitest/browser';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { Field, FieldLabel } from '../field';
import { Select } from './select';
import { SelectItem } from './select-items';
import { SelectContent, SelectTrigger, SelectValue } from './select-parts';
import type { SelectPresentation } from './select.types';

const SLOTS = ['Thursday, 8:00–12:00', 'Thursday, 13:00–17:00', 'Friday, 8:00–12:00'];

interface SlotsProps {
  readonly loading: boolean;
  readonly presentation?: SelectPresentation;
  readonly search?: boolean;
  readonly slots: readonly string[];
}

function Slots({ loading, presentation = 'popover', search = false, slots }: SlotsProps) {
  return (
    <Field>
      <FieldLabel>Pickup slot</FieldLabel>
      <Select
        loading={loading}
        messages={{ loading: 'Fetching pickup slots…' }}
        presentation={presentation}
        search={search}
      >
        <SelectTrigger>
          <SelectValue placeholder="Choose a slot" />
        </SelectTrigger>
        <SelectContent>
          {slots.map((slot) => (
            <SelectItem key={slot} value={slot}>
              {slot}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </Field>
  );
}

const layer = () =>
  document.querySelector<HTMLElement>('[data-ui="select"][data-part="positioner"]')!;
const rows = () => [...layer().querySelectorAll<HTMLElement>('[data-part="placeholder"] > *')];
const options = () => [...layer().querySelectorAll<HTMLElement>('[role="option"]')];
const status = () => layer().querySelector<HTMLElement>('[data-part="status"]')!;
const boxes = (elements: readonly HTMLElement[]) =>
  elements.map((element) => {
    const box = element.getBoundingClientRect();
    return [Math.round(box.top), Math.round(box.height)];
  });

async function open() {
  await userEvent.click(document.querySelector<HTMLElement>('[data-part="trigger"]')!);
  await vi.waitFor(() => expect(layer().hasAttribute('data-open')).toBe(true));
  await new Promise((resolve) => setTimeout(resolve, 300));
}

/**
 * A select waiting for its options drew three rows of a wait, the sentence of
 * the wait under them, and, when options were already there, both at once.
 */
describe('a select waiting for its options', () => {
  afterEach(async () => {
    await page.viewport(412, 915);
  });

  it.each([
    ['anchored', 'popover', 1024],
    ['in a sheet', 'auto', 390],
  ] as const)(
    'draws the first answer as rows where the options will stand, %s',
    async (_, presentation, width) => {
      await page.viewport(width, 844);
      const view = render(<Slots loading presentation={presentation} slots={[]} />);
      await open();
      const waiting = boxes(rows());
      const bar = rows()[0]!.querySelector<HTMLElement>('[data-ui="skeleton"]')!;
      const barStart = Math.round(bar.getBoundingClientRect().left);

      expect(rows()).toHaveLength(3);
      expect(layer().querySelector('[data-part="empty"]')).toBeNull();
      expect(status().textContent).toBe('Fetching pickup slots…');
      expect(status().getBoundingClientRect().height).toBeLessThanOrEqual(1);

      view.rerender(<Slots loading={false} presentation={presentation} slots={SLOTS} />);
      await vi.waitFor(() => expect(options()).toHaveLength(3));
      await new Promise((resolve) => setTimeout(resolve, 300));

      /* Nothing moves: each row stood in the box its option takes, its bar where the label starts. */
      expect(boxes(options())).toEqual(waiting);
      expect(
        Math.round(
          options()[0]!.querySelector('[data-part="label"]')!.getBoundingClientRect().left,
        ),
      ).toBe(barStart);
      expect(rows()).toHaveLength(0);
    },
  );

  it('keeps the options it has while the next answer travels, with no rows over them', async () => {
    render(<Slots loading slots={SLOTS} />);
    await open();

    expect(options()).toHaveLength(3);
    expect(rows()).toHaveLength(0);
    expect(layer().querySelector('[role="listbox"]')!.getAttribute('aria-busy')).toBe('true');
  });

  it('rings its search field while the answer to a query travels', async () => {
    const view = render(<Slots loading={false} search slots={SLOTS} />);
    await open();
    const icon = layer().querySelector<HTMLElement>('[data-part="search-icon"]')!;

    expect(icon.querySelector('[data-ui="spinner"]')).toBeNull();

    view.rerender(<Slots loading search slots={SLOTS} />);

    expect(icon.querySelector('[data-ui="spinner"]')).not.toBeNull();
    expect(options()).toHaveLength(3);
  });
});
